const express = require('express')
const router = express.Router()
const { create_commentreply, delete_commentreply, get_commentreply } = require("../controller/commentreply")
const verify_token = require('../middleware/verifytoken')

router.post("/create", verify_token, create_commentreply)

router.delete("/delete/:id", verify_token, delete_commentreply)

router.get("/comments/:commentid", get_commentreply)

module.exports = router