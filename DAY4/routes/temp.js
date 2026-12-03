
import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();

// Test AI route
router.get("/test", (req, res) => {
    res.send("AI Routes Working Successfully!");
});

// Summarize task
router.post("/summarize", async (req, res) => {
    try {
        const { task } = req.body || {};

        // Check empty task
        if (!task || typeof task !== "string" || !task.trim()) {
            return res.status(400).json({
                message: "Please provide a valid task."
            });
        }

        // Check task length
        if (task.length > 1000) {
            return res.status(400).json({
                message: "Task must be less than 1000 characters."
            });
        }

        // Gemini AI
        const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Summarize this task in 2 sentences: ${task}`
});

const summary = response.text.slice(0, 100);

res.json({
    summary: summary
});

    } catch (error) {
        console.error("Gemini Error:", error.message);

        res.status(500).json({
            message: "AI summarization failed",
            error: error.message
        });
    }
});

export default router;
