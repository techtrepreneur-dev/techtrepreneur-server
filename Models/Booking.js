const mongoose = require('mongoose')

const BookingSchema = new mongoose.Schema({
   name:String,
   phone:String,
   email:String,
   address:String,
   date:String,
   time:String,
   bookedTime: { 
    type: String, 
    default: () => new Date().toTimeString().split(' ')[0], // e.g., "22:22:50"
   },
   status: {
    type: String,
    default: "Pending"
  },
},
{timestamps:true})
module.exports = mongoose.model("Booking",BookingSchema)