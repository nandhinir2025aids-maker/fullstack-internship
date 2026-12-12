import dotenv from "dotenv";
import { Pinecone } from "@pinecone-database/pinecone";

dotenv.config();

const apiKey = process.env.PINECONE_API_KEY?.trim();
const hasUsableApiKey = apiKey && !apiKey.startsWith("your_");
export const indexName = process.env.PINECONE_INDEX?.trim() || "pulseworks-docs";

export const pinecone = hasUsableApiKey ? new Pinecone({ apiKey }) : null;
export const index = pinecone ? pinecone.index(indexName) : null;

export async function ensurePineconeIndex() {
  if (!pinecone) {
    throw new Error("PINECONE_API_KEY is missing");
  }

  try {
    await pinecone.describeIndex(indexName);
    return index;
  } catch (error) {
    const message = error?.message?.toLowerCase() || "";
    const isMissingIndex =
      error?.status === 404 ||
      error?.statusCode === 404 ||
      message.includes("not found") ||
      message.includes("404");

    if (!isMissingIndex) {
      throw error;
    }

    await pinecone.createIndex({
      name: indexName,
      dimension: 1536,
      metric: "cosine",
      vectorType: "dense",
      spec: {
        serverless: {
          cloud: "aws",
          region: "us-east-1",
        },
      },
      waitUntilReady: true,
    });

    return pinecone.index(indexName);
  }
}

export default pinecone;