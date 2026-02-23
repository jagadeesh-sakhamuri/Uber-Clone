const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bycrypt = require('bcrypt');

module.exports.authUser = async (req,res,next)=>{
    // we can get token from header or cookies 
    const token =req.cookies.token || req.headers.authorization?.split(' ')[1]; // we have to split because token is coming in format
    if(!token){
        return res.status(401).json({ message: "Unauthorized" });
    }

    const isblacklisted = await userModel.findOne({ token: token });
    if(isblacklisted){
        return res.status(401).json({ message: "Unauthorized" });
    }



    //decode the token
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded._id);
        
        req.user = user; // we will get user data in req.user in all the routes where we will use this middleware   
        return next();
    }catch(err){
        return res.status(400).json({ message: "Unauthorized" });
    }
}