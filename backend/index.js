const express = require('express')
const { default: mongoose } = require('mongoose')
const app = express()
const dotenv = require('dotenv')
const cors = require('cors')
dotenv.config()
const authrouter = require("./routes/auth")
const userrouter = require("./routes/user")
const commentreplyrouter = require("./routes/commentreply")
const commentroute = require("./routes/comment")
const contactus = require("./routes/Contactus")
const cookiesparser = require('cookie-parser')
const newsrouter = require("./routes/news")
const redisClient = require('./redisClient');
const client = require('prom-client');
client.collectDefaultMetrics();

const connectDB = async () => {

    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database connected successfully")
    } catch (error) {
        console.error("MongoDB connection failed:", error)
    }

    try {
        await redisClient.connect()
        console.log("Redis client connected successfully")
    } catch (error) {
        console.error("Redis connection failed:", error)
    }
}

app.use(express.json())
app.use(cookiesparser())

const allowedOrigins = [
    process.env.FRONTEND_URL,
    process.env.STANDARD_URL,
    process.env.SERVER_URL,
];

app.use(cors({ 
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        } else {
            return callback(new Error('Not allowed by CORS'));
        }
    }, 
    credentials: true 
}));

app.options('/*any', cors());

app.get("/metrics", async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

app.use("/api/news", newsrouter)
app.use("/api/auth", authrouter)
app.use("/api/users", userrouter)
app.use("/api/comment", commentroute)
app.use("/api/commentreply", commentreplyrouter)
app.use("/api/contactus", contactus)

connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
});