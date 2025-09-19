import express from 'express';
import { generateImage } from '../controllers/imageController.js';
import userAuth from '../middlewares/auth.js';

//created one router using express
const imageRouter = express.Router();

//now in this router we will add the path and the controller function so that we can create api endpiont
imageRouter.post('/generate-image', userAuth, generateImage);

export default imageRouter;