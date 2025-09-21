require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Contact = require("./models/Contact");
const contactRoutes = require("./routes/Contact");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Use contact routes for POST requests
app.use("/contacts", contactRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    status: "Server is running", 
    dbConnected: mongoose.connection.readyState === 1,
    timestamp: new Date().toISOString()
  });
});

// GET all contacts
app.get("/contacts", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        message: "Database connection not available. Please check MongoDB Atlas IP whitelist settings." 
      });
    }
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    console.error("GET /contacts error:", err.message);
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// DELETE a contact by ID
app.delete("/contacts/:id", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        message: "Database connection not available. Please check MongoDB Atlas IP whitelist settings." 
      });
    }
    await Contact.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (err) {
    console.error("DELETE /contacts/:id error:", err.message);
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// Start server after MongoDB connects
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
