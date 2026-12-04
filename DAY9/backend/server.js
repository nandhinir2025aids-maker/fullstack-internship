
import express from "express";
import cors from "cors";
import "dotenv/config";

import aiRoutes from "./routes/airoutes.js";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.send("Gemini AI Chatbot Backend Running!");
});

app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
