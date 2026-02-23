const userModel = require('../models/user.model');
const userService = require('../services/user.service');
const blacklistTokenModel = require('../models/blacklistToken.model');

//to take action based on validation result
const  { validationResult } = require('express-validator');

module.exports.registerUser = async (req,res,next)=>{
    
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array() });
    } // if there is anything wrong in firstname,email,password - that msg is showed 

    const {fullname,email,password} = req.body;

    const hashedPassword = await userModel.hashPassword(password); // we have created the has password method in user model

    const user=await userService.createUser({
        firstname:fullname.firstname,
        lastname:fullname.lastname,
        email,
        password:hashedPassword
    });

    // now after creating user , we need to generate the token . to genetare token the methhod is return in user model
    const  token = user.generateAuthToken();

    res.status(201).json({ token , user});
}

module.exports.loginUser = async (req,res,next)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({ errors: errors.array() });
    }

    const {email,password} = req.body;

    //lets whether user exist or not
    const user = await userModel.findOne({ email }).select('+password'); // we have to select password because we have set select false in user model
    if(!user){
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(password); // created comparePassword method in user model to compare the password coming from frontend and the hashed password in database
    if(!isMatch){
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = user.generateAuthToken();

    res.cookie('token', token ); // to store token in cookies - we will use this token in auth middleware to get user data
    res.status(200).json({ token, user });
}

module.exports.getUserProfile = async (req,res,next)=>{
    // we will get user id from token - we will create a middleware for that ( using middleware we will show only the data of present logged in user)
    res.status(200).json({ user: req.user });
}

module.exports.logoutUser = async (req,res,next)=>{ 
    res.clearCookie('token'); // to clear token from cookies
    const token=req.cookies.token || req.headers.authorization.split(' ')[1]; 
    
    await blacklistTokenModel.create({ token }); // to store the token in blacklist collection - so that we can check in auth middleware whether the token is blacklisted or not
    
    res.status(200).json({ message: "Logged out successfully" });
}