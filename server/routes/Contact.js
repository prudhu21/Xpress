const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const mongoose = require("mongoose");

// Add a new contact
router.post("/", async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        message: "Database connection not available. Please check MongoDB Atlas IP whitelist settings." 
      });
    }
    
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const contact = new Contact({ name, email, phone });
    const savedContact = await contact.save();
    res.status(201).json(savedContact);
  } catch (err) {
    console.error("POST /contacts error:", err.message);
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

module.exports = router;
