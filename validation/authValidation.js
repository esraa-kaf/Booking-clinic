const {body, check,param}=require("express-validator");
const User=require("../Models/userModel")
/////////////////////////////////////////////////////////*******************************/////////////////////////////////////////////////
exports.signUpValidate=[
    body("name").notEmpty().withMessage(" you must enter your name").isString().withMessage("name must string"),
    body("password").notEmpty().withMessage("you must enter your password").isStrongPassword({
        minLength: 6,
     
      }).withMessage("must be strong"),


    body("phone").notEmpty().withMessage("you must enter your phone").isNumeric().withMessage("must be numeric").isLength(11).withMessage("must be 11 number"),
    check("phone").custom((value) => {
        return User.findOne( { phone: value }).then((user) => {
          if (user) {
            return Promise.reject("you have used this before");
          }
        });
      }),

      
    ],
    exports.updateValidate=[
      param('id').isMongoId().withMessage("it must be 24 characters long"),
      body("name").notEmpty().withMessage(" you must enter your name").isString().withMessage("name must string"),
      body("password").notEmpty().withMessage("you must enter your password").isStrongPassword({
          minLength: 6,
       
        }).withMessage("must be strong"),
  
  
      body("phone").notEmpty().withMessage("you must enter your phone").isNumeric().withMessage("must be numeric").isLength(11).withMessage("must be 11 number"),
      check("phone").custom((value) => {
          return User.findOne( { phone: value }).then((user) => {
            if (user) {
              return Promise.reject("you have used this before");
            }
          });
        }),
    exports.changePassword=[
      param('id').isMongoId().withMessage("it must be 24 characters long"),
      body("password").notEmpty().withMessage("you must enter your password").isStrongPassword({
        minLength: 6,
     
      }).withMessage("must be strong"),


    ]
        
      ]