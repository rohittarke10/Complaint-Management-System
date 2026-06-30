const express = require("express");
const cors = require("cors");
const complaintRoutes = require("./routes/complaint.routes");

const authRoutes = require("./routes/auth.routes");
const authenticate = require("./middleware/auth.middleware");

const workerRoutes = require("./routes/worker.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/complaints", complaintRoutes);
app.use("/api/workers", workerRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("Complaint Management API Running...");
});

// Authentication Routes
app.use("/api/auth", authRoutes);

// Protected Route
app.get("/api/profile", authenticate, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to your profile",
        user: req.user
    });
});

module.exports = app;