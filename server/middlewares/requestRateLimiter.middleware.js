// rateLimiter.js
const rateLimit = require("express-rate-limit");

const requestRateLimiter = rateLimit({
  windowMs: 1000, // 15 minutes
  max: 1, // limit each IP to 100 requests per windowMs
  message: "Too many requests, please try again later.",
});

module.exports = requestRateLimiter;
