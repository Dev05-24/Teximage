//we need to find the user id using json web token
import jwt from 'jsonwebtoken';

//creating middleware function
const userAuth = async (req, res, next) =>{
    //so in the headers a token will be added 
    const { token } = req.headers;

    if(!token){
       return res.json({ success: false, message: 'Not Authorized. Login Again' })
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        if(tokenDecode.id){
            req.body = req.body || {}; //ensuring req.body is not empty
            //if token id is available then we gonna attach it to body
            req.body.userId = tokenDecode.id;
        }else{
            return res.json({ success: false, message: 'Not Authorized. Login again'})
        }

        //it will execute the controller function which return the user credit
        next();

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export default userAuth;