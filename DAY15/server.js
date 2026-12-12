import dotenv from "dotenv";
import express from "express";

dotenv.config();

import documentRoutes from "./routes/documentRoutes.js";
import { ensurePineconeIndex } from "./config/pinecone.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/api/documents", documentRoutes);

app.use((error, req, res, next) => {
  console.error(error.message || "Unexpected server error");

  if (error?.status === 429) {
    return res.status(429).json({ error: "Gemini or Pinecone rate limit exceeded. Please try again." });
  }
  if (error?.message?.includes("GEMINI_API_KEY")) {
    return res.status(500).json({ error: "GEMINI_API_KEY is missing" });
  }
  if (error?.message?.includes("PINECONE_API_KEY")) {
    return res.status(500).json({ error: "PINECONE_API_KEY is missing" });
  }

  return res.status(500).json({
    error: "The request could not be completed. Check the API keys and Pinecone connection.",
  });
});

async function startServer() {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const pineconeKey = process.env.PINECONE_API_KEY?.trim();

  if (!geminiKey || geminiKey.startsWith("your_")) {
    console.warn("Warning: GEMINI_API_KEY is missing");
  }
  if (!pineconeKey || pineconeKey.startsWith("your_")) {
    console.warn("Warning: PINECONE_API_KEY is missing");
  }

  if (pineconeKey && !pineconeKey.startsWith("your_")) {
    try {
      await ensurePineconeIndex();
    } catch (error) {
      console.warn(`Pinecone index could not be prepared: ${error.message}`);
    }
  }

  app.listen(PORT, () => {
    console.log(`PulseWorks RAG server is listening on http://localhost:${PORT}`);
  });
}

startServer();