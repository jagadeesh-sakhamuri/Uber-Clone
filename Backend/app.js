const dotenv = require('dotenv');
dotenv.config();
const  express = require('express');
const cors = require('cors');
const app=express();

app.use(cors()); // in deployment , we will add our domain - to accept req from domain only 


app.get('/',(req,res)=>{
    res.send("Hello World");
})


module.exports = app;