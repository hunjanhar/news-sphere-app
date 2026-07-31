const jwt = require("jsonwebtoken")

const verify_token = (req, res, next) => {
    const token = req.cookies.token
    if (!token) {
        res.status(401).json('unauthorized')
    }
    jwt.verify(token, process.env.SECRETKEY, async (error, data) => {
        if (error) {
            res.status(403).json("token is not valid")
        }
        req.userid = data.id
        next()
    })
}

module.exports = verify_token