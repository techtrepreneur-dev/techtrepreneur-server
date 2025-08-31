const express = require('express')
const { createBooking, getBookings, getBooking, updateStatus, deleteBooking, getBookingsDates } = require('../Controllers/booking-controller.js')

const router = express.Router()

router.post('/create', createBooking)
router.get('/all', getBookings)
router.get('/date/all', getBookingsDates)
router.get('/:id', getBooking)
router.patch('/update-status', updateStatus)
router.delete('/:id', deleteBooking)

module.exports = router