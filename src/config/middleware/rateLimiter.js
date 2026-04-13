const ratelimit = require("../upstash.js");

const rateLimiter = async (req, res, next) => {
    //Per-user => jhon jane
    try {
        const { success } = await ratelimit.limit("my-rate-limit");

        if (!success) {
            return res.status(429).json({
                message: "Too many requests, Please try again later",
            });
        }

        next();
    } catch (error) {
        console.error("Rate limit error:", error);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

module.exports = rateLimiter;
