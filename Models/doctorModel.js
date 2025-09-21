const mongoose = require('mongoose')

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  available: { type: Boolean, default: true }, // متاح للحجز ولا لا
  phone: { type: String },
}, { timestamps: true });

const Doctor = mongoose.model('Doctor' ,doctorSchema )
module.exports= Doctor
