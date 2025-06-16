const mongoose = require('mongoose')

const PaymentSchema = new mongoose.Schema({
   id:String,
   name:String,
   email:String,
   amount:String,
    time: { 
    type: String, 
    default: () => new Date().toTimeString().split(' ')[0], // e.g., "22:22:50"
   },
   status:String,
},
{timestamps:true})
module.exports = mongoose.model("Payment",PaymentSchema)