const express = require('express')
const router = express.Router()
const { get_comment, create_comment, delete_comment } = require("../controller/comment")
const verify_token = require('../middleware/verifytoken')

router.post("/create", verify_token, create_comment)

router.get("/getcomment/:title", get_comment)

router.delete("/deletecomment/:id", verify_token, delete_comment)

module.exports = router