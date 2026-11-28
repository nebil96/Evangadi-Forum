const express = require ("express");
const router = express.Router();

const authMiddleWare = require('../middleWare/authMiddleware')
//user controllers
const {register, login, checkUser} = require ("../Controller/userController")
//register route
router.post('/register', register)

// login route
router.post('/login', login)

// check route
router.get('/check', authMiddleWare , checkUser)

module.exports = router