const mongoose = require('mongoose')

const CommentUs = new mongoose.Schema({
    comment: {
        type: String,
        required: true,
    },
    userid: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    }

}, { timestamps: true })

module.exports = mongoose.model("CommentUs", CommentUs)