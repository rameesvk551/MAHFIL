
import express ,{Router} from 'express'
const router : Router = express.Router();
import { userRegistration } from "../controller/auth.controller";
import { verifyUserOtp } from '../controller/auth.controller.js';

router.post('/user-registration',userRegistration);
router.post('/verify-otp',verifyUserOtp);
router.post('/user-login',userRegistration);
router.post('/forgot-password',userRegistration);
router.post('/reset-password',userRegistration);
router.post('/verify-forgot-password-otp',userRegistration);

export default router;