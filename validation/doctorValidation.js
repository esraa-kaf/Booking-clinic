const {body, check,param}=require("express-validator");
const Doctor = require("../Models/doctorModel");

exports.validationDoctors=[
    body('name').notEmpty().withMessage(" you must enter your name").isString().withMessage("name must string"),
    body('specialty').notEmpty().withMessage(" you must enter your specialty").isString().withMessage("name must string"),
    body("phone").notEmpty().withMessage("you must enter your phone").isNumeric().withMessage("must be numeric").isLength(11).withMessage("must be 11 number"),
    check("phone").custom((value) => {
        return Doctor.findOne( { phone: value }).then((doctor) => {
          if (doctor) {
            return Promise.reject("you have used this before");
          }
        })
    }),
    exports.updateDoctorValidation=[
      param('id').isMongoId().withMessage("it must be 24 characters long"),
      body('specialty').notEmpty().withMessage(" you must enter your specialty").isString().withMessage("name must string"),
      body("phone").notEmpty().withMessage("you must enter your phone").isNumeric().withMessage("must be numeric").isLength(11).withMessage("must be 11 number"),
      check("phone").custom((value) => {
          return Doctor.findOne( { phone: value }).then((doctor) => {
            if (doctor) {
              return Promise.reject("you have used this before");
            }
          })
      })
    ]
]