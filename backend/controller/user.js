const user = require("../models/user")
const bcrypt = require('bcrypt')
const comment = require("../models/comment")
const commentreply = require("../models/commentreply")
const redisClient = require('../redisClient')

const update = async (req, res) => {
    try {
        if (req.body.password) {
            const salt = await bcrypt.genSalt(10)
            req.body.password = await bcrypt.hashSync(req.body.password, salt)
        }
        const updateduser = await user.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true })
        const { password, ...info } = updateduser._doc
        res.status(200).json(info)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

const delete_user = async (req, res) => {
    try {
        const userId = req.params.id
        const userComments = await comment.find({ userid: userId })
        const commentTitlesToClear = [...new Set(userComments.map(c => c.title))]
        const deletedCommentIds = userComments.map(c => c._id.toString())
        const userReplies = await commentreply.find({ userid: userId })
        const replyCommentIdsToClear = [...new Set(userReplies.map(r => r.commentid.toString()))]
        const allReplyKeysToClear = [...new Set([...deletedCommentIds, ...replyCommentIdsToClear])]
        const userdeleted = await user.findByIdAndDelete(userId)
        await comment.deleteMany({ userid: userId })
        await commentreply.deleteMany({ userid: userId })

        try {
            if (redisClient && redisClient.isOpen) {
                for (const title of commentTitlesToClear) {
                    if (title) await redisClient.del(`comments:${title}`)
                }
                for (const commentId of allReplyKeysToClear) {
                    if (commentId) await redisClient.del(`replies:${commentId}`)
                }
            }
        } catch (redisError) {
            console.error("Redis cache flush failed on user deletion:", redisError.message)
        }

        res.status(200).json(userdeleted)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

const get_user = async (req, res) => {
    try {
        const user_ = await user.findById(req.params.id)
        if (!user_) return res.status(404).json("User not found")
        const { password, ...info } = user_._doc
        res.status(200).json(info)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

module.exports = {
    update,
    delete_user,
    get_user
}