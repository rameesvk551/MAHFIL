import { NextFunction } from "express";
import { ValidationError } from "@packages/errorHandler";
import redis from "@packages/libs/redis";
import { renderTemplate, sendEmail } from "./sendMail";
import prisma from "@packages/libs/prisma/index.js";


const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const phoneRegex = /^\+?[1-9]\d{1,14}$/; // E.164 format
export const validateRegistrationData = (data: any,userType:"user" | "seller") => {

  const {name,email,password,phone_number,country}=data;
  if (!name || !email || !password || (userType==="seller" && !country || !phone_number)) {
    throw new ValidationError("Missing required fields");
  }
if (!emailRegex.test(email)) {
    throw new ValidationError("Invalid email format");
  }
  if (!passwordRegex.test(password)) {
    throw new ValidationError("Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.");
  }
  if (userType==="seller" && !phoneRegex.test(phone_number)) {
    throw new ValidationError("Invalid phone number format");
  }
  return true;
}



export const sendOtp= async(name:string,email:string,template:string)=>{
    const otp =crypto.randomInt(100000, 999999).toString();

await sendEmail(email, 'Verify your email', template, { name, otp });
    redis.set(`otp:${email}`,otp, 'EX', 300); 
await redis.set(`otp_cool_down:${email}`,"true", 'EX', 60); 
}


    export const checkOtpRestriction= async(email:string,next:any)=>{
   if(await redis.get(`otp_lock:${email}`)){
    return next(new ValidationError("Too many incorrect OTP attempts. Please try again later."));
    }

    if(await redis.get(`otp_spam_lock:${email}`)){
    return next(new ValidationError("Too many OTP requests. Please try again later."));
    }

    if(await redis.get(`otp_cool_down:${email}`)){
    return next(new ValidationError("Please wait before requesting a new OTP."));
    }
}

export const trackOtpRequest= async(email:string,next:NextFunction)=>{
    const otpRequestKey =`otp_request_count:${email}`;
    const requests = await parseInt(await redis.get(otpRequestKey)) || 0;

    if (requests > 2) {
        await redis.set(`otp_spam_lock:${email}`, "true", 'EX', 3600);
        return next(new ValidationError("Too many OTP requests. Please try again later."));
    }

    await redis.set(otpRequestKey, (requests + 1).toString(), 'EX', 3600);  
  }
     export const veryfyOtp= async(email:string,otp:string,res:Response,next:NextFunction)=>{
        const storedOtp = await redis.get(`otp:${email}`);
        if (!storedOtp ) {

                return next(new ValidationError("OTP has expired or is invalid. Please request a new one."));

               const failedAttemptsKey = `otp_lock:${email}`;
            const attempts = await parseInt(await redis.get(failedAttemptsKey)) || 0;


            if(storedOtp.code !== otp){

            if (attempts >= 2) {
                await redis.set(`otp_lock:${email}`, "locked", 'EX', 3600);
                await redis.del(`otp:${email}`,failedAttemptsKey);
                return next(new ValidationError("Too many incorrect OTP attempts. Please try again later."));
            } 

            await redis.set(failedAttemptsKey, (attempts + 1).toString(), 'EX', 3600);
            return next(new ValidationError("Invalid OTP. Please try again."));
        }

        await redis.del(`otp:${email}`,failedAttemptsKey);
    }
      }


     // handle forgot password
     export const handleForgotPassword = async (req: Request, res: Response, next: NextFunction, userType: "user" | "seller") => {
         const { email } = req.body;

          if (!email) { 
            throw new ValidationError("Email is required");
        }
        if (!emailRegex.test(email)) {
            throw new ValidationError("Invalid email format");
        }


        const user =  userType==="user"? await prisma.user.findUnique({ where: { email } }): await prisma.seller.findUnique({ where: { email } });
       
        if (!user) {
            throw new ValidationError("Email is not registered");
        }
        await checkOtpRestriction(email,next);
        await trackOtpRequest(email,next);
        await sendOtp(user.name,email, userType==="user" ? "user-activation-mail":"seller-activation-mail");    
        res.status(200).json({ message: " OTP has been sent." });

    }


    export const verifyForgotPasswordOtp= async(req:Request,res:Response,next:NextFunction)=>{
        const {email,otp}=req .body;
        if(!email || !otp)    {
            throw new ValidationError("Email and OTP are required");
        }
verifyOtp(email,otp,res,next);
        res.status(200).json({success: true, message: "OTP verified successfully." });
    }