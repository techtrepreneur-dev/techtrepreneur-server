const mongoose = require('mongoose')

const NewsletterSchema = new mongoose.Schema({
    email: String,
    time: {
        type: String,
        default: () => new Date().toTimeString().split(' ')[0], // e.g., "22:22:50"
    }
},
    { timestamps: true })
module.exports = mongoose.model("Newsletter", NewsletterSchema)