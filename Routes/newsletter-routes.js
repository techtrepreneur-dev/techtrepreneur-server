const express = require('express')
const { createEmail } = require('../Controllers/newsletter-controller.js')

const router = express.Router()

router.post('/create', createEmail)
// router.get('/all',getMessages)
// router.get('/:id',getMessage)
// router.patch('/update-status',updateStatus)
// router.delete('/:id',deleteMessage)

module.exports = router