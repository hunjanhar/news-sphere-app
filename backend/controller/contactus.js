const CommentUs = require("../models/contactus")

const create_comment = async (req, res) => {
    try {
        const co = new CommentUs(req.body)
        const savepost = await co.save()
        res.status(200).json(savepost)
    }
    catch (error) {
        res.status(500).json(error)
    }
}

module.exports = {
    create_comment,
}