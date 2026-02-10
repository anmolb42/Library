const express = require('express')
const app=express();
const cors=require('cors')
const mongoose=require('mongoose')
const cookieParser=require('cookie-parser')
const bodyParser = require('body-parser')
require('dotenv').config()

//Middleware 
app.use(express.json())
app.use(bodyParser.json({ limit: "30mb", extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser())

app.use(
    cors({
        origin:'http://localhost:5173/',
        credentials:'true',
        methods:['GET','POST','PUT','DELETE']

    })
)

const port = process.env.PORT||5000;

app.listen(port ,()=>{
    console.log(`Server is running on ${port}`)
})