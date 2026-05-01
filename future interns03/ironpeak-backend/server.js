const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──
app.use(cors({
  origin: "http://localhost:5173", // React frontend URL
  methods: ["GET", "POST"],
  credentials: true,
}));
app.use(express.json());

// ── File to store submissions ──
const DATA_FILE = path.join(__dirname, "data", "submissions.json");

// Make sure data folder exists
if (!fs.existsSync(path.join(__dirname, "data"))) {
  fs.mkdirSync(path.join(__dirname, "data"));
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
}

// ── Helper: Read submissions ──
function readSubmissions() {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

// ── Helper: Save submission ──
function saveSubmission(data) {
  const submissions = readSubmissions();
  submissions.push(data);
  fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2));
}

// ────────────────────────────────────────────
// ROUTES
// ────────────────────────────────────────────

// Health check
app.get("/", (req, res) => {
  res.json({ status: "✅ IronPeak Fitness Backend is running!" });
});

// POST /api/contact — Handle Free Trial Form
app.post("/api/contact", (req, res) => {
  const { name, phone, goal, plan } = req.body;

  // ── Validation ──
  if (!name || !phone || !goal || !plan) {
    return res.status(400).json({
      success: false,
      message: "All fields are required: name, phone, goal, plan.",
    });
  }

  if (name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Name must be at least 2 characters.",
    });
  }

  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(phone.replace(/\s+/g, "").replace("+91", ""))) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid 10-digit Indian mobile number.",
    });
  }

  // ── Save to file ──
  const submission = {
    id: Date.now(),
    name: name.trim(),
    phone: phone.trim(),
    goal,
    plan,
    submittedAt: new Date().toISOString(),
  };

  try {
    saveSubmission(submission);
    console.log("📋 New submission saved:", submission);

    return res.status(200).json({
      success: true,
      message: `Thanks ${name}! We'll call you within 24 hours to book your free trial.`,
      data: submission,
    });
  } catch (err) {
    console.error("Error saving submission:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
});

// GET /api/submissions — View all submissions (admin use)
app.get("/api/submissions", (req, res) => {
  try {
    const submissions = readSubmissions();
    res.json({
      success: true,
      count: submissions.length,
      data: submissions,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not read submissions." });
  }
});

// ── Start Server ──
app.listen(PORT, () => {
  console.log(`\n🚀 IronPeak Backend running at http://localhost:${PORT}`);
  console.log(`📋 View submissions: http://localhost:${PORT}/api/submissions\n`);
});
