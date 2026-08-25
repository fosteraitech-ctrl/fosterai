import express from "express";
import { getSiteContent, upsertSiteContent } from "../controllers/siteContentController.js";
import { requireAdminAuth } from "../middleware/adminAuth.js";

const router = express.Router();

router.get("/site-content/:key", getSiteContent);
router.put("/site-content/:key", requireAdminAuth, upsertSiteContent);

export default router;
