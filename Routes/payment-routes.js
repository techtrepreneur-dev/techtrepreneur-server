const express = require('express')
const { createPayment, getPayments } = require('../Controllers/payment-controller.js')

const router = express.Router()

router.post('/create',createPayment)
router.get('/all',getPayments)


module.exports = router