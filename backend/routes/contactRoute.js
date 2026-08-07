import express from "express";
import { createContact, getContacts } from '../controllers/contactController.js';

// Define your routes here
const router = express.Router();

// Route to create a new contact
router.post("/contact", createContact);

// Route to get all contacts
router.get("/contacts", getContacts);

// Export the router
export default router;
