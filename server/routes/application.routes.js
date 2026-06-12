import express from "express";
import { 
    applyForJob, 
    getMyApplications, 
    getJobApplications, 
    updateApplicationStatus,
    getAllApplications
} from "../controllers/application.controller.js";
import protect from "../middlewares/auth.middleware.js";
import authorizeRoles from "../middlewares/role.middleware.js";

const router = express.Router();

router.post("/:id/apply", protect, authorizeRoles("candidate"), applyForJob);
router.get("/my", protect, authorizeRoles("candidate"), getMyApplications);
router.get("/all", protect, authorizeRoles("admin"), getAllApplications); 

router.get("/:id/applicants", protect, authorizeRoles("recruiter"), getJobApplications);
router.put("/:id/status", protect, authorizeRoles("recruiter"), updateApplicationStatus);

export default router;