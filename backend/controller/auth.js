const user = require("../models/user")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const register = async (req, res) => {
    try {
        const username = req.body.username
        const email = req.body.email
        const password = req.body.password

        const existingUser = await user.findOne({ $or: [{ email }] });
        if (existingUser) {
            return res.status(400).json({ message: "User have already Registered" });
        }

        const salt = await bcrypt.genSalt(10)
        const hashpassword = await bcrypt.hashSync(password, salt)
        const newuser = user({ username, email, password: hashpassword })
        const saveuser = await newuser.save()
        res.status(200).json(saveuser)

    }
    catch (error) {
        res.status(500).json(error)
    }
}

const login = async (req, res) => {
    try {

        const user_exits = await user.findOne({ email: req.body.email })

        if (!user_exits) {
            return res.status(400).json({ message: 'User not found !!!' })
        }

        const match_pass = await bcrypt.compare(req.body.password, user_exits.password)
        if (!match_pass) {
            return res.status(400).json({ message: "Incorrect Password" })
        }
        //res.status(200).json(user_exits)
        const token = jwt.sign({ _id: user_exits._id, username: user_exits.username, email: user_exits.email }, process.env.SECRETKEY, { expiresIn: "3d" })
        const { password, ...info } = user_exits._doc
        res.cookie("token", token).status(200).json(info)

    }
    catch (error) {
        res.status(500).json(error)
    }
}

const logout = async (req, res) => {
    try {
        res.clearCookie('token', { sameSite: "none", secure: true }).status(200).json("User Logout")
    }
    catch (error) {
        res.status(500).json(error)
    }
}

const refetch = async (req, res) => {
    const token__ = req.cookies.token 
    if (!token__) {
        return res.status(401).json({ message: "No token provided, user not logged in" })
    }
    jwt.verify(token__, process.env.SECRETKEY, async (error, data) => {
        if (error) {
            return res.status(401).json({ message: "Token invalid or expired" })
        }
        res.status(200).json(data)
    })
}

module.exports = {
    register,
    login,
    logout,
    refetch
}





