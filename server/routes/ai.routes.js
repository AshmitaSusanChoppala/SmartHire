import express from "express";
import { getJobRecommendations } from "../controllers/ai.controller.js";
import protect from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/recommendations", protect, authorizeRoles("candidate"), getJobRecommendations);

export default router;