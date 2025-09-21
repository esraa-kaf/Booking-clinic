const mongoose = require('mongoose')
const dbConnection=async()=>{
    mongoose.connect(process.env.DB).then(()=>{
        console.log('Connected to MongoDB')
    });
   
}
module.exports = dbConnection