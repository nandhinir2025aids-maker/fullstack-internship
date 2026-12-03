
import express from "express";
import User from "../models/usermodel.js";

const router = express.Router();

// GET - Fetch all users
router.get("/", async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// GET - Fetch user by ID
router.get("/:id", async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

// POST - Create new user
router.post("/", async (req, res, next) => {
  try {
    console.log("Received data:", req.body);

    const user = await User.create({
      fullName: req.body.fullName,
      email: req.body.email,
      age: req.body.age,
      role: req.body.role,
    });

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

// PUT - Update user
router.put("/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        fullName: req.body.fullName,
        email: req.body.email,
        age: req.body.age,
        role: req.body.role,
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

// DELETE - Delete user
router.delete("/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    next(error);
  }
});

export default router;
