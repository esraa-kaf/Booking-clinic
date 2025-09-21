const express = require('express');
const dotenv = require('dotenv');
var bodyParser = require('body-parser')
dotenv.config();
const app = express();
app.use(express.json())
// app.use(express.json({limit: '25mb'}));
app.use(bodyParser.text({ limit: '5mb' }));
const dbConnection=require('./config/database')
const bookingRoutes = require ('./Routes/bookingRoutes')
const userRoutes = require ('./Routes/userRoutes')
const doctorRoutes = require ('./Routes/doctorRoutes')
const authRoutes= require ('./Routes/authRoutes')
app.use(bookingRoutes);
app.use(userRoutes);
app.use(doctorRoutes);
app.use(authRoutes)

dbConnection();
app.listen(process.env.PORT,()=>{
    console.log(`Server started on ${process.env.PORT}`);
    
})

//PORT=3000
//DB='mongodb://localhost:27017/booking'

//JWT_SECRET=mySuperSecretKey