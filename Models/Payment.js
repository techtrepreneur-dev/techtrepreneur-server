const mongoose = require('mongoose')

const PaymentSchema = new mongoose.Schema({
   id:String,
   name:String,
   email:String,
   amount:String,
   status:String,
},
{timestamps:true})
module.exports = mongoose.model("Payment",PaymentSchema)