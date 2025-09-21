const express=require('express')
const router = express.Router()
const userController = require('../Controllers/userController')
const authValidation = require('../validation/authValidation')
const {access,authMiddleware}=require('../Middleware/authMiddleware')
router.get('/getAllUsers',authMiddleware([access.Admin]),userController.getallUsers)
router.get('/getUser/:id',authMiddleware([access.User, access.Admin]),userController.getOneUser)
router.put('/updateUser/:id',authMiddleware([access.User, access.Admin]),authValidation.updateValidate,userController.updateUser)
router.delete('/deleteUser/:id',authMiddleware([access.Admin]),userController.deleteUser)
router.put('/change-password/:id',authValidation.changePassword, userController.changePassword)


module.exports =router