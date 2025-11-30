const Booking = require('../Models/Booking')

const createBooking = async (req, res) => {
    try {
        const body = req.body
        const result = await Booking.insertOne(body)

        res.status(201).json({
            success: true,
            data: result,
            error:""
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            data:[],
            error: "Something went wrong with server"
        })
    }
}

const getBookings = async (req, res) => {
    try {
        const result = await Booking.find({}).sort({ createdAt: -1 })

        res.status(200).json({
            success: true,
            data: result,
            error:""
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            data:[],
            error: "Something went wrong with server"
        })
    }
}

const getBookingsDates = async (req, res) => {
    try {
        dateParam = req.query.date
        const result = await Booking.find({ date: dateParam })
        res.status(200).json({
            success: true,
            data: result,
            error:""
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            data:[],
            error: "Something went wrong with server"
        })
    }
}

const getBooking = async (req, res) => {
    try {
        const id = req.params.id
        const result = await Booking.findById(id)

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Not found"
            })
        }

        res.status(200).json({
            success: true,
            data: result
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Something went wrong with server"
        })
    }
}


const updateStatus = async (req, res) => {
    try {
        const body = req.body
        const result = await Booking.findByIdAndUpdate(body.id, { status: body.status })

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Not found"
            })
        }


        res.status(201).json({
            success: true,
            message: "Status Updated"
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Something went wrong with server"
        })
    }
}

const deleteBooking = async (req, res) => {
    try {
        const id = req.params.id
        const result = await Booking.deleteOne({ _id: id })

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Booking deleted"
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Something went wrong with server"
        })
    }
}

module.exports = { createBooking, getBookings, getBooking, updateStatus, deleteBooking, getBookingsDates }