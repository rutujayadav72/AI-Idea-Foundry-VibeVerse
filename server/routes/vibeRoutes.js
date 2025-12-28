import express from "express";
import { generateMoodContent } from "../controllers/vibeController.js";

const router = express.Router();

router.post("/",  generateMoodContent);

export default router;
