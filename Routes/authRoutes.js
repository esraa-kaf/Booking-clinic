const express = require('express')
const router= express.Router()

const authController = require('../Controllers/authController')
const authValidation = require('../validation/authValidation')

router.post('/signUP',authValidation.signUpValidate,authController.signUp)
router.post('/signIn',authValidation.signUpValidate,authController.signIn)


module.exports=router