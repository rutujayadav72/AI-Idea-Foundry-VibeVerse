import express from "express";
import jwt from "jsonwebtoken";
import { generateIdea, getSavedIdeas } from "../controllers/ideaController.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "secret123";

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ message: "Unauthorized" });

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ message: "Invalid Token" });
    }
};

router.post("/generate", authMiddleware, generateIdea);
router.get("/saved", authMiddleware, getSavedIdeas);

export default router;

