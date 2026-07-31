const express = require('express')
const router = express.Router()
const { update, delete_user, get_user } = require("../controller/user")
const verify_token = require('../middleware/verifytoken')

// Update
router.put("/update/:id", verify_token, update)

// delete
router.delete("/delete/:id", verify_token, delete_user)

// get user
router.get("/getuser/:id", get_user)

module.exports = router