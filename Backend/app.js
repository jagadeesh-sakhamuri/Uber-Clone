const dotenv = require('dotenv');
dotenv.config();
const  express = require('express');
const cors = require('cors');
const app=express();
const  cookieParser = require('cookie-parser');

const connectToDb = require('./db/db');
connectToDb();

app.use(cookieParser()); // to parse cookies coming from frontend - we will use this to get token from cookies in auth middleware
app.use(cors()); // in deployment , we will add our domain - to accept req from domain only 
app.use(express.json()); // to parse json data coming from frontend

const userRoutes = require('./routes/user.routes');

app.get('/',(req,res)=>{
    res.send("Hello World");
})
app.use('/users',userRoutes); // to use user routes - for registration and login

module.exports = app;