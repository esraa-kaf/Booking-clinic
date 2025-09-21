const Doctor =require('../Models/doctorModel') 

// create a new doctor
exports.createDoctor = async (req, res) => {
    try {
      const doctor = new Doctor(req.body);
      await doctor.save();
      res.status(201).json(doctor);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // get all doctors
  exports.getallDoctors = async (req, res) => {
    try {
      const doctors = await Doctor.find({});
      if(!doctors)res.status(404).json({message: 'No doctor found'})
      res.status(200).json(doctors);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // get one doctor by id
  exports.getOneDoctor = async (req, res) => {
    try { 
      const doctor =await Doctor.findById(req.params.id);
      if(!doctor)res.status(404).json({message: 'No doctor found'})
      res.status(200).json(doctor);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // update doctor information
  exports.updateOneDoctor = async (req, res) => {
    try { 
      const doctor =await Doctor.findByIdAndUpdate(req.params.id,req.body,{new:true});
     if(!doctor)res.status(404).json({message: 'No doctor found'})
      res.status(201).json(doctor);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // delete a doctor
  exports.deleteDoctor = async (req, res) => {
    try { 
      const doctor =await Doctor.findByIdAndDelete(req.params.id);
     if(!doctor)res.status(404).json({message: 'No doctor found'})
      res.status(201).json(doctor);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };