const express = require('express')
const router = express.Router()
const { fetch_news_by_category, fetch_news_by_country, fetch_news_by_query, fetch_news_by_date, fetch_news_headlines, fetch_general_news} = require("../controller/news")

router.get("/getnewsbycategory", fetch_news_by_category)
router.get("/getnewsbycountry", fetch_news_by_country)
router.get("/getnewsbyquery", fetch_news_by_query)
router.get("/getnewsbydate", fetch_news_by_date)
router.get("/getgeneralnews", fetch_general_news)
router.get("/getnewsheadlines", fetch_news_headlines)

module.exports = router
