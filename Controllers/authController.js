const bcrypt = require('bcrypt')
const jwt =require('jsonwebtoken');
const User=require('../Models/userModel');
exports.signUp = async (req, res) => {
    try {
      const { name, phone, password  } = req.body;
  
      // هل phone موجود؟
      const existingUser = await User.findOne({ phone });
      if (existingUser) return res.status(400).json({ message: "User already exists" });
  
      // تشفير الباسورد
      const hashedPassword = await bcrypt.hash(password, 10);
  
      // حفظ المستخدم
      const user = await User.create({ name, phone, password: hashedPassword });
  
      res.status(201).json({ message: "User registered successfully", user });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

exports.signIn=async(req,res)=>{
   
  
    const { phone, password } = req.body;
    const user = await User.findOne({ phone });
    if (!user) return res.status(400).json({ message: "User not found" });
      if(user){
        bcrypt.compare(password, user.password, function(err, result){
            if(result){
                const token = jwt.sign({id:user.id ,phone:user.phone },process.env.JWT_SECRET,{ expiresIn: "2d" })
                res.status(200).json({
                    status_code:200,
                    data:{result,token, role: user.role},
                    message:"password is valid"
                })
            }else{
                res.status(500).json({
                    status_code:500,
                    message:"password is not valid"
                })
            }
          
        });
        }
      }
    
  

