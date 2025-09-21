const User =require('../Models/userModel') 
const bcrypt = require('bcrypt')
  // get all users
  exports.getallUsers = async (req, res) => {
    try {
      const users = await User.find({}).select('-password');
      if(!users)res.status(404).json({message: 'No user found'})
      res.status(200).json(users);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // get one user by id
  exports.getOneUser = async (req, res) => {
    try { 
      const user =await User.findById(req.params.id).select('-password');
      if(!user)res.status(404).json({message: 'No user found'})
      res.status(200).json(user);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // update doctor information
  exports.updateUser = async (req, res) => {
 

    try { 
      console.log("Data sent:", req.body);
      const findUser =await User.findByIdAndUpdate(req.params.id,
        { name: req.body.name ,phone: req.body.phone,password: req.body.password},
        {new:true ,runValidators: true});
        await findUser.save();
        console.log("Updated user:", findUser);
     if(!findUser)res.status(404).json({message: 'No user found'})
      return res.status(200).json(findUser);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };

  // // change password
  exports.changePassword=async(req,res)=>{
    try{
        const user = await User.findByIdAndUpdate(req.params.id,
            { password: await bcrypt.hash(req.body.password, 13),
             passwordChangedAt: Date.now()}, {new:true});
             if(!user)res.status(404).json({message:'User not found'})
                res.status(200).json(user)
    }
    catch(error)
    {
        res.status(400).json({ message: error.message });
    }
  }
  // delete a doctor
  exports.deleteUser = async (req, res) => {
    try { 
      const user =await User.findByIdAndDelete(req.params.id);
     if(!user)res.status(404).json({message: 'No user found'})
      res.status(201).json(user);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };