import userModel from "../models/userModel.js";
import FormData from "form-data";
import axios from "axios";

export const generateImage = async (req, res) =>{
    try {
        const { userId, prompt } = req.body;

        const user = await userModel.findById(userId);

        if(!user || ! prompt){
            return res.json({ success: false, message: 'Missing details' });
        }
        //if user and prompt both are available then we will check the userBalance because we can't generate the image if the balance is 0
        if(user.creditBalance === 0 || userModel.creditBalance < 0){
            return res.json({ success: false, message: 'No credit balance', creditBalance: user.creditBalance });
        }
        //if balance is > 0 then generate the image using api provided by clipdrop

        const formData = new FormData();
        formData.append('prompt', prompt);

        const {data} = await axios.post('https://clipdrop-api.co/text-to-image/v1',formData, {
             headers: {
                'x-api-key': process.env.CLIPDROP_API,
            },
            responseType: 'arraybuffer'
        })

        const base64Image = Buffer.from(data, 'binary').toString('base64');
        const resultImage = `data:image/png;base64,${base64Image}`;

        //after image generation we need to deduct the credit balance
        await userModel.findByIdAndUpdate(user._id, {creditBalance: user.creditBalance - 1 });

        res.json({ success: true, message: "Image generated", creditBalance: user.creditBalance - 1, resultImage });

    } catch (error) {
        console.log(error.message);
       res.json({ success: false, message: error.message }) 
    }
}