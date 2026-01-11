const redis = require("redis");
require('dotenv').config(); // Ensure this is at the top

const redisClient = redis.createClient({
    url: process.env.REDIS_URL
});

// For better debugging on your resume project, add these:
redisClient.on('error', err => console.log('Redis Client Error', err));
redisClient.on('connect', () => console.log('Connected to Redis Cloud'));

module.exports = redisClient;