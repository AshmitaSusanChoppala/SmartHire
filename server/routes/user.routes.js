import express from "express";
import protect from "../middlewares/auth.middleware.js";
import { getProfile, updateProfile, getAllUsers } from "../controllers/user.controller.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.get("/all", protect, authorizeRoles("admin"), getAllUsers);

export default router;