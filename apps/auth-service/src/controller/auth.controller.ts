import e, { Request, Response, NextFunction } from 'express';
import { checkOtpRestriction, sendOtp, trackOtpRequest, validateRegistrationData } from '../utils/auth.helper';
import prisma from '@packages/libs/prisma';
import { ValidationError } from '@packages/errorHandler';
import { AuthenticationError } from '../../../../packages/errorHandler/index.js';
import { setCookie } from '../utils/cookies/setCookie.js';
import bcrypt from 'bcryptjs';

export const userRegistration= async (req:Request,res:Response,next:NextFunction)=>{
   
    try {
        const { name,email} = req.body;
        validateRegistrationData(req.body, "user");

        const existingUser = await prisma.user.findUnique({
            where: { email:email }
        });
        if (existingUser) {
            throw new ValidationError('Email is already registered.');
        }


        await checkOtpRestriction(email,next);
        await trackOtpRequest(email,next);
        await sendOtp(name,email,"user-activation-mail");

         res.status(200).json({ message: "User registration data is valid. OTP sent to email." });
    } catch (error) {
        next(error);
    }
};

//veryfy user with otp
export const verifyUserOtp= async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const {email,otp,password,name}=req.body;     
        if(!email || !otp || !password || !name){
            throw new ValidationError("Email, OTP, password, and name are required");
        }
   
        const existingUser = await prisma.user.findUnique({
            where: { email:email }
        });
        if (existingUser) {
            throw new ValidationError('Email is already registered.');
        }


        await veryfyOtp(email,otp,res,next);

const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            }
        });

        if(!newUser){
            throw new Error("Failed to create user");
        }

        res.status(201).json({success: true, message: "User created successfully." });
    
 
    } catch (error) {
        next(error);
    }
}


//login user
export const loginUser= async(req:Request,res:Response,next:NextFunction)=>{    
    try {   
        const {email,password}=req.body;
        if(!email || !password){
            throw new ValidationError("Email and password are required");
        }

        const user = await prisma.user.findUnique({
            where: { email:email }
        });
        if (!user) {
            throw new AuthenticationError('user does not exist.');

        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            throw new AuthenticationError('Invalid password.');
        }

        const accessToken = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
 const refreshToken = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_REFRESH_SECRET as string, { expiresIn: '7d' });


 //stor refresh token in http only cookie
setCookie(res, 'refreshToken', refreshToken);
setCookie(res, 'accessToken', accessToken);

res.status(200).json({success: true, message: "Login successful", user: { id: user.id, name: user.name, email: user.email } });

    } catch (error) {
        next(error);
    }
}


//forgot password       
export const forgotPassword= async(req:Request,res:Response,next:NextFunction)=>{
    try {


        await handleForgotPassword(req,res,next,'user');
    } catch (error) {
        next(error);
    }
}

//veryfyforgot password otp
export const verifyForgotPasswordOtp= async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const {email,otp}=req.body;
        verifyForgotPasswordOtp(req,res,next);
        res.status(200).json({success: true, message: "OTP verified successfully." });


export const resetPassword= async(req:Request,res:Response,next:NextFunction)=>{
    try {
        const {email,newPassword}=req.body;     
        if(!email || !newPassword){
            throw new ValidationError("Email and new password are required");
        }
        const user = await prisma.user.findUnique({
            where: { email:email }
        });
        if (!user) {
            throw new ValidationError('user does not exist.');


        }  
        
        const userSamePassword = await bcrypt.compare(newPassword, user.password);
        if (userSamePassword) {
            throw new ValidationError('New password must be different from the old password.');
        }
        
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const updatedUser = await prisma.user.update({
            where: { email: email },
            data: { password: hashedPassword }
        });
        if(!updatedUser){
            throw new Error("Failed to update password");
        }
        res.status(200).json({success: true, message: "Password updated successfully." });

    } catch (error) {
        next(error);
    }