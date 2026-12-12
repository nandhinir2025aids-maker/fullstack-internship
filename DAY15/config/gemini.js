import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY?.trim();
const hasUsableApiKey = apiKey && !apiKey.startsWith("your_");

export const gemini = hasUsableApiKey ? new GoogleGenAI({ apiKey }) : null;

export default gemini;