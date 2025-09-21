const Booking= require('../Models/bookingModel')
exports.createBooking = async(req, res) =>{
    
    try {
        const booking = new Booking(req.body)
        await booking.save()
        res.status(201).json(booking);
    } catch (error) {
      res.status(400).json({ message: error.message }); 
    }
}

exports.getallBooking = async (req, res) => {
    try {
      const booking = await Booking.find({});
      if(!booking)res.status(404).json({message: 'No booking found'})
      res.status(200).json(booking);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };