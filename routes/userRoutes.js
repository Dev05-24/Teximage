import express from 'express';
import { registerUser, loginUser, userCredits, paymentRazorpay, verifyRazorpay } from '../controllers/userController.js';
import userAuth from '../middlewares/auth.js';

const userRouter = express.Router();

//now we need to create endpoint in the userRouter and provide these controller to them

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
//userAuth is a middleware that convert the token into userid
userRouter.get('/credits', userAuth, userCredits);
userRouter.post('/pay-razor', userAuth, paymentRazorpay);
userRouter.post('/verify-razor', verifyRazorpay);

export default userRouter;