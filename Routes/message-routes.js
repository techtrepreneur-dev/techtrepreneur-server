const express = require('express')
const {createMessage, getMessages,updateStatus,deleteMessage, getMessage} = require('../Controllers/message-controller.js')

const router = express.Router()

router.post('/create',createMessage)
router.get('/all',getMessages)
router.get('/:id',getMessage)
router.patch('/update-status',updateStatus)
router.delete('/:id',deleteMessage)

module.exports = router