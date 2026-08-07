import express from "express";
import { generateCertificate } from "../controllers/certificateController.js";

const router = express.Router();

// Route to generate and download the certificate
router.post("/download-certificate", generateCertificate);


export default router;
