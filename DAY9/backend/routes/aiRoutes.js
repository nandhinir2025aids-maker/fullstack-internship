
import express from "express";
import { chatWithAI } from "../controllers/aiController.js";
import aiLimiter from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/chat", aiLimiter, chatWithAI);

export default router;
