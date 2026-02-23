const userModel = require('../models/user.model');
const userService = require('../services/user.service');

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