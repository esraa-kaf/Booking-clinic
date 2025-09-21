const {body, check,param}=require("express-validator");
const Booking = require("../Models/bookingModel")

exports.validateBooking=[

    body('doctorId').notEmpty().withMessage("you must enter doctor id"),
    body('userId').notEmpty().withMessage("you must enter user id"),
    body("date").notEmpty().withMessage("Date is required").isISO8601().withMessage("Invalid date format").toDate(),
    check("date").custom((value) => {
        const bookingDate = new Date(value);
         if (isNaN(bookingDate.getTime())) {
           throw new Error("Invalid date");
           }

        const now = new Date();
         now.setHours(0, 0, 0, 0); // نخلي الوقت صفر عشان نقارن بس التاريخ

        if (bookingDate < now) {            
            throw new Error("Booking date must be today or in the future");
          }
          console.log("Booking Date (only date):", bookingDate.toISOString().split("T")[0]);

       return true;
    })
]