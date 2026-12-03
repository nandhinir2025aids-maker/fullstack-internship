import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, 
    limit: 5,
    message: "Too many requests from this IP, please try again after a minute.",
    standardHeaders: true,
    legacyHeaders: false,
});
export default aiLimiter;