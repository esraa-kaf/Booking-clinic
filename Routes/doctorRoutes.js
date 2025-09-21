const express = require('express')
const router= express.Router()

const doctorController = require('../Controllers/doctorController')
const doctorValidation=require('../validation/doctorValidation')
const {access,authMiddleware}=require('../Middleware/authMiddleware')

router.post('/newDoctor',authMiddleware([access.Admin]),doctorValidation.validationDoctors,doctorController.createDoctor)
router.get('/getDoctors',doctorController.getallDoctors)
router.get('/getOneDoctor/:id',doctorController.getOneDoctor)
router.put('/updateOneDoctor/:id',authMiddleware([access.Admin]),doctorValidation.updateDoctorValidation,doctorController.updateOneDoctor)
router.delete('/deleteOneDoctor/:id',authMiddleware([access.Admin]),doctorController.deleteDoctor)



module.exports=router