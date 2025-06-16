const mongoose = require('mongoose')

const MessageSchema = new mongoose.Schema({
   name:String,
   email:String,
   phone:String,
   message:String,
    time: { 
    type: String, 
    default: () => new Date().toTimeString().split(' ')[0], // e.g., "22:22:50"
   },
   status: {
    type: String,
    default: "New"
  }
},
{timestamps:true})
module.exports = mongoose.model("Message",MessageSchema)