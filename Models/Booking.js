const mongoose = require('mongoose')

const BookingSchema = new mongoose.Schema({
   name:String,
   phone:String,
   email:String,
   address:String,
   date:String,
   time:String,
   status: {
    type: String,
    default: "Pending"
  }
},
{timestamps:true})
module.exports = mongoose.model("Booking",BookingSchema)