const commentreply = require("../models/commentreply")
const redisClient = require('../redisClient')

const create_commentreply = async (req, res) => {
    try {
        const postt = {
            commentid: req.body.commentid,
            comment: req.body.comment,
            userid: req.body.userid,
            username: req.body.username,
            email: req.body.email
        }
        const po = new commentreply(postt)
        const savepost = await po.save()

        if (req.body.commentid && redisClient && redisClient.isOpen) {
            const cacheKey = `replies:${req.body.commentid}`
            await redisClient.del(cacheKey)
        }

        res.status(200).json(savepost)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

const delete_commentreply = async (req, res) => {
    try {
        const commentreplydelete = await commentreply.findByIdAndDelete({ _id: req.params.id })

        if (commentreplydelete && redisClient && redisClient.isOpen) {
            const cacheKey = `replies:${commentreplydelete.commentid}`
            await redisClient.del(cacheKey)
        }

        res.status(200).json(commentreplydelete)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

const get_commentreply = async (req, res) => {
    try {
        const commentId = req.params.commentid
        const cacheKey = `replies:${commentId}`

        if (redisClient && redisClient.isOpen) {
            const cachedReplies = await redisClient.get(cacheKey)
            if (cachedReplies) return res.status(200).json(JSON.parse(cachedReplies))
        }

        const co = await commentreply.find({ commentid: commentId })

        if (redisClient && redisClient.isOpen) {
            await redisClient.setEx(cacheKey, 600, JSON.stringify(co))
        }

        res.status(200).json(co)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

module.exports = {
    create_commentreply,
    delete_commentreply,
    get_commentreply
}