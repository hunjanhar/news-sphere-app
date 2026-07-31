const axios = require('axios');
const redisClient = require('../redisClient');

const buildApiUrl = (endpoint, queryParams) => {
    const baseUrl = process.env.NEWS_API_URL.endsWith('/') 
        ? process.env.NEWS_API_URL 
        : `${process.env.NEWS_API_URL}/`;
    return `${baseUrl}${endpoint}?${queryParams}&apiKey=${process.env.NEWS_API_KEY}`;
};

const fetch_news_by_category = async (req, res) => {
    try {
        const { category } = req.query;
        const cacheKey = `news:category:${category}`;
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) return res.json(JSON.parse(cachedData));

        const targetUrl = buildApiUrl('top-headlines', `category=${category}&country=us`);
        const response = await axios.get(targetUrl);

        await redisClient.setEx(cacheKey, 900, JSON.stringify(response.data));
        res.json(response.data);
    } catch (error) {
        const statusCode = error.response?.status || 500;
        res.status(statusCode).json({ error: error.response?.data?.message || 'NewsAPI error' });
    }
}

const fetch_news_by_country = async (req, res) => {
    try {
        const { country } = req.query;
        const cacheKey = `news:country:${country}`;
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) return res.json(JSON.parse(cachedData));

        // Everything requires a search query term 'q'—you cannot just pass a country code to everything!
        // To fix this, we use the top-headlines endpoint for country codes.
        const targetUrl = buildApiUrl('top-headlines', `country=${country}`);
        const response = await axios.get(targetUrl);
        
        await redisClient.setEx(cacheKey, 900, JSON.stringify(response.data));
        res.json(response.data);
    } catch (error) {
        const statusCode = error.response?.status || 500;
        res.status(statusCode).json({ error: error.response?.data?.message || 'NewsAPI error' });
    }
};

const fetch_news_by_query = async (req, res) => {
    try {
        const { q } = req.query;
        const cacheKey = `news:query:${q}`;
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) return res.json(JSON.parse(cachedData));

        const targetUrl = buildApiUrl('everything', `q=${encodeURIComponent(q)}`);
        const response = await axios.get(targetUrl);

        await redisClient.setEx(cacheKey, 900, JSON.stringify(response.data));
        res.json(response.data);
    } catch (error) {
        const statusCode = error.response?.status || 500;
        res.status(statusCode).json({ error: error.response?.data?.message || 'NewsAPI error' });
    }
};

const fetch_news_by_date = async (req, res) => {
    try {
        const { date } = req.query;
        const cacheKey = `news:date:${date}`;
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) return res.json(JSON.parse(cachedData));

        const targetUrl = buildApiUrl('everything', `q=general&from=${date}&to=${date}`);
        const response = await axios.get(targetUrl);

        await redisClient.setEx(cacheKey, 900, JSON.stringify(response.data));
        res.json(response.data);
    } catch (error) {
        const statusCode = error.response?.status || 500;
        res.status(statusCode).json({ error: error.response?.data?.message || 'NewsAPI error' });
    }
};

const fetch_news_headlines = async (req, res) => {
    try {
        const cacheKey = 'news:headlines';
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) return res.json(JSON.parse(cachedData));
        const targetUrl = buildApiUrl('top-headlines', 'country=us&pageSize=10');
        const response = await axios.get(targetUrl);
        
        await redisClient.setEx(cacheKey, 900, JSON.stringify(response.data));
        res.json(response.data);
    } catch (error) {
        console.error("Headlines fallback error:", error.message);
        res.status(500).json({ error: 'Failed to fetch trending headlines' });
    }
}

const fetch_general_news = async (req, res) => {
    try {
        const cacheKey = 'news:general';
        const cachedData = await redisClient.get(cacheKey);
        if (cachedData) return res.json(JSON.parse(cachedData));

        const targetUrl = buildApiUrl('top-headlines', 'category=general&country=us');
        const response = await axios.get(targetUrl);

        await redisClient.setEx(cacheKey, 900, JSON.stringify(response.data));
        res.json(response.data);
    } catch (error) {
        const statusCode = error.response?.status || 500;
        res.status(statusCode).json({ error: error.response?.data?.message || 'NewsAPI error' });
    }
};

module.exports = {
    fetch_news_by_category,
    fetch_news_by_country,
    fetch_news_by_query,
    fetch_news_by_date,
    fetch_general_news,
    fetch_news_headlines
}