const express = require('express');
const router = express.Router();

// first we need to validate the data coming from frontend - we can use express-validator for that
const { body } = require('express-validator');
const userController = require('../controllers/user.controller');
router.post('/register', [
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({ min: 3 }).withMessage('First name should be at least 3 characters long'),
    body('password').isLength({ min: 6 }).withMessage('Password should be at least 6 characters long'), 
],
    require('../controllers/user.controller').registerUser
)

//here validtor only checks the data and if there is anything wrong and you want to take some action - it is taken in controller 

module.exports = router;