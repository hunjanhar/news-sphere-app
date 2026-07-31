const express = require('express')
const router = express.Router()
const { register, login, logout, refetch } = require("../controller/auth")

// Register
router.post("/register", register)

// login
router.post("/login", login)

// logout
router.get("/logout", logout)

router.get('/refetch', refetch)

module.exports = router