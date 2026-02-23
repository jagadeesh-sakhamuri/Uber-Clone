const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    fullname:{
        firstname:{
            type:String,
            required:true,
            minlength:[3,"First name should be at least 3 characters long"],
        },
        lastname:{
            type:String,
            minlength:[3,"Last name should be at least 3 characters long"],
        }
    },
    email:{
        type:String,
        required:true,
        unique:true,
        minlength:[5,"Email should be at least 5 characters long"],
    },
    password:{
        type:String,
        required:true,
        select:false, // to hide password when we fetch user data
    },

    socketId:{
        type:String,
    }// used for tracking driver live location 
});

// bcrypt jsonwebtoken- for generating token and hashing password 

userSchema.methods.generateAuthToken = function() {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET,{expiresIn:'24h'}); // token will expire in 1 day
    return token;
}

userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
}

//static method 
userSchema.statics.hashPassword = async function(password) {
    return await bcrypt.hash(password, 10);
}

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;