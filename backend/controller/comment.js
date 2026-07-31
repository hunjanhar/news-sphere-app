const comment = require("../models/comment")
const commentreply = require("../models/commentreply")
const redisClient = require('../redisClient')

const create_comment = async (req, res) => {
    try {
        const co = new comment(req.body)
        const savepost = await co.save()

        if (req.body.title && redisClient && redisClient.isOpen) {
            const cacheKey = `comments:${req.body.title}`
            await redisClient.del(cacheKey)
        }

        res.status(200).json(savepost)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

const get_comment = async (req, res) => {
    try {
        const title = req.params.title
        const cacheKey = `comments:${title}`

        if (redisClient && redisClient.isOpen) {
            const cachedComments = await redisClient.get(cacheKey)
            if (cachedComments) return res.status(200).json(JSON.parse(cachedComments))
        }

        const co = await comment.find({ title: title })

        if (redisClient && redisClient.isOpen) {
            await redisClient.setEx(cacheKey, 600, JSON.stringify(co))
        }

        res.status(200).json(co)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

const delete_comment = async (req, res) => {
    try {
        const commentdelete = await comment.findByIdAndDelete(req.params.id)
        await commentreply.deleteMany({ commentid: req.params.id })

        if (commentdelete && redisClient && redisClient.isOpen) {
            await redisClient.del(`comments:${commentdelete.title}`)
            await redisClient.del(`replies:${req.params.id}`)
        }

        res.status(200).json(commentdelete)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

module.exports = {
    create_comment,
    get_comment,
    delete_comment
}