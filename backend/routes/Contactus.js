const express = require('express')
const router = express.Router()
const { create_comment } = require("../controller/contactus")
const verify_token = require('../middleware/verifytoken')

router.post("/create", verify_token, create_comment)

module.exports = router