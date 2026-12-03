import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import userroutes from "./routes/userroutes.js";
import logger from "./middleware/logger.js";
import checkRole from "./middleware/checkRole.js";

const app = express();
app.use(cors());
app.use(logger);

app.use(express.json());
app.use(checkRole);

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGODB_URI ;

app.use(express.json());
app.use("/api/users", userroutes);

app.use((error, req, res, next) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "A user with that email already exists" });
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error" });
});

mongoose
  .connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("MongoDB connection failed:", error.message));

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});