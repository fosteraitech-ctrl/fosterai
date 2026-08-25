import express from "express";
import { adminLogin, adminMe, adminChangePassword } from "../controllers/adminAuthController.js";
import { requireAdminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

router.post("/admin/login", adminLogin);
router.get("/admin/me", requireAdminAuth, adminMe);
router.post("/admin/change-password", requireAdminAuth, adminChangePassword);

export default router;
