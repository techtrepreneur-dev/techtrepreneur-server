const express = require('express')
const {createAdmin, getAdmins, getAdmin, updateAdmin, changePassword} = require('../Controllers/admin-controller.js')

const router = express.Router()

router.post('/create',createAdmin)
router.get('/all',getAdmins)
router.get('/:id',getAdmin)
router.patch('/update',updateAdmin)
router.patch('/update-password',changePassword)


module.exports = router