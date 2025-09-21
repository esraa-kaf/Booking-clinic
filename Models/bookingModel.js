const mongoose = require('mongoose')
const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  date: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ["pending", "confirmed", "cancelled"], 
    default: "pending" 
  }
}, { timestamps: true });


bookingSchema.pre("save", async function (next) {
  const Booking = mongoose.model("Booking");

  const existingBooking = await Booking.findOne({
    doctor: this.doctor,
    date: this.date,
    status: { $ne: "canceled" } // لو الحجز ملغي مش مشكلة
  });

  if (existingBooking) {
    const err = new Error("This doctor is already booked at this time");
    return next(err);
  }

  next();
});


const booking = mongoose.model('Booking' ,bookingSchema )
module.exports= booking