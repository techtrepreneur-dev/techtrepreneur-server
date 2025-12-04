require("dotenv").config()
const express = require("express")
const mongoose = require('mongoose')

const BookingRoutes = require('./Routes/booking-routes')
const NewsletterRoutes = require('./Routes/newsletter-routes')
// const MessageRoutes = require('./Routes/message-routes')
// const AdminRoutes = require('./Routes/admin-routes')
// const AuthRoutes = require('./Routes/auth-routes')

const app = express()

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("Database connected"))
    .catch((e) => console.log(e))

app.use(express.json())

app.use("/api/booking", BookingRoutes)
app.use("/api/newsletter", NewsletterRoutes)
// app.use("/api/message",MessageRoutes)
// app.use("/api/admin",AdminRoutes)
// app.use("/api/auth",AuthRoutes)

app.listen(process.env.PORT, () => {
    console.log("Server is running")
})