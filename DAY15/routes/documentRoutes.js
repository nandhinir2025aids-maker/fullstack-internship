import { Router } from "express";
import multer from "multer";
import { randomUUID } from "crypto";
import gemini from "../config/gemini.js";
import { ensurePineconeIndex, index as configuredIndex } from "../config/pinecone.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (request, file, callback) => {
    const isTxtExtension = file.originalname.toLowerCase().endsWith(".txt");
    const isTxtMime = file.mimetype === "text/plain";

    if (!isTxtExtension || (!isTxtMime && file.mimetype !== "application/octet-stream")) {
      return callback(new multer.MulterError("LIMIT_UNEXPECTED_FILE", "Only TXT files are allowed"));
    }

    callback(null, true);
  },
});

function splitText(text, chunkSize = 1000, overlap = 200) {
  const chunks = [];
  const normalizedText = text.replace(/\r\n/g, "\n").trim();

  for (let start = 0; start < normalizedText.length; start += chunkSize - overlap) {
    const chunk = normalizedText.slice(start, start + chunkSize).trim();
    if (chunk) {
      chunks.push(chunk);
    }
  }

  return chunks;
}

async function createEmbedding(text, taskType) {
  if (!gemini) {
    throw new Error("GEMINI_API_KEY is missing");
  }

  const response = await gemini.models.embedContent({
    model: "gemini-embedding-001",
    contents: [text],
    config: {
      outputDimensionality: 1536,
      taskType,
    },
  });

  const values = response.embeddings?.[0]?.values;
  if (!values || values.length !== 1536) {
    throw new Error("Gemini returned an invalid embedding");
  }

  return values;
}

router.post("/upload", (request, response, next) => {
  upload.single("document")(request, response, (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return response.status(413).json({ error: "The TXT file is too large. Maximum size is 10 MB." });
      }
      return response.status(400).json({ error: "Invalid upload. Use a TXT file with the field name document." });
    }
    if (error) {
      return next(error);
    }
    next();
  });
}, async (request, response, next) => {
  try {
    if (!request.file) {
      return response.status(400).json({ error: "No TXT document was uploaded." });
    }

    const text = request.file.buffer.toString("utf8").trim();
    if (!text) {
      return response.status(400).json({ error: "The uploaded document is empty." });
    }

    if (!configuredIndex) {
      return response.status(500).json({ error: "PINECONE_API_KEY is missing" });
    }

    const pineconeIndex = await ensurePineconeIndex();
    const chunks = splitText(text);

    const records = [];
    for (let i = 0; i < chunks.length; i += 1) {
      const values = await createEmbedding(chunks[i], "RETRIEVAL_DOCUMENT");
      records.push({
        id: `${randomUUID()}-${i}`,
        values,
        metadata: {
          text: chunks[i],
          fileName: request.file.originalname,
        },
      });
    }

    for (let i = 0; i < records.length; i += 100) {
      await pineconeIndex.upsert({
        records: records.slice(i, i + 100),
      });
    }

    return response.status(201).json({
      message: "Document uploaded and stored successfully",
      chunksUploaded: chunks.length,
    });
  } catch (error) {
    next(error);
  }
});

router.post("/ask", async (request, response, next) => {
  try {
    const question = typeof request.body?.question === "string"
      ? request.body.question.trim()
      : "";

    if (!question) {
      return response.status(400).json({ error: "Question is required and cannot be empty." });
    }

    if (!gemini) {
      return response.status(500).json({ error: "GEMINI_API_KEY is missing" });
    }
    if (!configuredIndex) {
      return response.status(500).json({ error: "PINECONE_API_KEY is missing" });
    }

    const pineconeIndex = await ensurePineconeIndex();
    const questionEmbedding = await createEmbedding(question, "RETRIEVAL_QUERY");
    const searchResults = await pineconeIndex.query({
      vector: questionEmbedding,
      topK: 3,
      includeMetadata: true,
    });

    const chunks = (searchResults.matches || [])
      .map((match) => match.metadata?.text)
      .filter((text) => typeof text === "string" && text.trim());

    if (chunks.length === 0) {
      return response.status(404).json({
        error: "No relevant document chunks were found. Upload a document first.",
      });
    }

    const context = chunks.join("\n\n");
    const answerResponse = await gemini.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Answer the question using only the context below. If the context does not contain the answer, say that clearly.\n\nContext:\n${context}\n\nQuestion:\n${question}`,
    });

    return response.json({ answer: answerResponse.text });
  } catch (error) {
    next(error);
  }
});

export default router;