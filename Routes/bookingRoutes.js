const express= require('express')
const router=express.Router()
const bookingController=require('../Controllers/bookingController')
const bookingValidation  = require('../validation/bookingValidation')
const validationMiddleware = require('../Middleware/validationMiddleware')
const { authMiddleware,access } = require('../Middleware/authMiddleware')

router.post('/createBooking',authMiddleware([access.Admin , access.User]),bookingValidation.validateBooking,validationMiddleware,bookingController.createBooking)
router.get('/getallbookings',authMiddleware([access.Admin]),validationMiddleware,bookingController.getallBooking)




module.exports =router