const express = require("express");
const router = express.Router();
const User = require("../models/User");

const generateUserId = () => "USR-" + Math.random().toString(36).substr(2, 6).toUpperCase();
const generatePass = () => Math.random().toString(36).substr(2, 8);

// POST register request
router.post("/register-request", async (req, res) => {
  try {
    const user = new User({ ...req.body, status: "pending" });
    await user.save();
    res.json({ success: true, message: "Registration request sent" });
  } catch (err) { res.status(500).json(err); }
});

// GET registration requests — ALL statuses for admin view
// But only show pending ones as "needing action"
router.get("/pending-requests", async (req, res) => {
  try {
    // Return ALL requests so admin can see approved/rejected too
    const requests = await User.find({}).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) { res.status(500).json(err); }
});

// GET only truly pending (for dashboard count)
router.get("/only-pending", async (req, res) => {
  try {
    const requests = await User.find({ status: "pending" }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) { res.status(500).json(err); }
});

// POST approve — generates ID + password and updates status
router.post("/approve/:id", async (req, res) => {
  try {
    const userId = generateUserId();
    const password = generatePass();
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status: "approved", userId, password },
      { new: true }
    );
    res.json({ success: true, userId, password, user });
  } catch (err) { res.status(500).json(err); }
});

// POST reject
router.post("/reject/:id", async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { status: "rejected" });
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// POST login
router.post("/login", async (req, res) => {
  try {
    const { userId, password } = req.body;
    const user = await User.findOne({ userId, password, status: "approved" });
    if (!user) return res.status(401).json({ success: false, message: "Invalid credentials or not approved" });
    res.json({ success: true, user });
  } catch (err) { res.status(500).json(err); }
});

// GET all approved users
router.get("/all", async (req, res) => {
  try {
    const users = await User.find({ status: "approved" });
    res.json(users);
  } catch (err) { res.status(500).json(err); }
});

// GET user profile
router.get("/profile/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) { res.status(500).json(err); }
});

module.exports = router;
