const mongoose = require('mongoose')

const CommentReply = new mongoose.Schema({
    commentid: {
        type: String,
        required: true,
    },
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

module.exports = mongoose.model("CommentReply", CommentReply)