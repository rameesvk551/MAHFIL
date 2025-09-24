import nodemailer from 'nodemailer'
import ejs from 'ejs'
import path from 'path'
import dotenv from 'dotenv'
import { ValidationError } from '../../../../../packages/errorHandler/index.js';
import redis from '../../../../../packages/libs/redis/index.js';

dotenv.config();
    
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    service:process.env.SMTP_SERVICE,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
    },

})


//render an ejs template
export const renderTemplate = async (templateName: string, data:Record<string, any>):Promise<string> => {
    const templatePath = path.join(process.cwd(),'auth-service', 'src', 'utils', 'sendMail', 'email-templates', `${templateName}.ejs`);
    return ejs.renderFile(templatePath, data);
};


//send email
export const sendEmail = async (to: string, subject: string, templateName: string, data: Record<string, any>) => {
    const html = await renderTemplate(templateName, data);
    const mailOptions = {
        from: process.env.SMTP_USER,
        to,
        subject,
        html,
    };
    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error('Error sending email:', error);
    } 


  