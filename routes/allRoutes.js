const express = require('express')
const router = new express.Router()

const authController = require('../controllers/authController')
const authMiddleware = require('../middlewares/authMiddleware')
//register
router.post('/registeruser',authController.registerController)
//login
router.post('/loginuser',authController.loginController)
//all user
router.get('/all-user',authController.getallUserController)
//single
router.get('/single/:id',authController.getSingleUserController)
//update
router.put('/loginuser/:id',authMiddleware,authController.updateUserController)
//delete
router.delete('/loginuser/:id',authMiddleware,authController.deleteUserController)

module.exports = router

