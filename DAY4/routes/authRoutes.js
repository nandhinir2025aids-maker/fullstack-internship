
import express from "express";

const router = express.Router();

import {
    register,
    login,
    getMe,
    logout
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import authorize from "../middleware/roleMiddleware.js";

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected route
router.get("/me", protect, getMe);

// Admin only
router.get(
    "/admin",
    protect,
    authorize("admin"),
    (req, res) => {
        res.json({
            message: "Welcome Admin!"
        });
    }
);

// Admin and Faculty
router.get(
    "/faculty",
    protect,
    authorize("admin", "faculty"),
    (req, res) => {
        res.json({
            message: "Welcome Faculty!"
        });
    }
);

// Any logged-in user
router.get(
    "/dashboard",
    protect,
    (req, res) => {
        res.json({
            message: "Welcome to your dashboard",
            user: req.user
        });
    }
);

// Logout
router.post("/logout", logout);

export default router;
