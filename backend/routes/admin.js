const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");

// POST /api/admin/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("ADMIN LOGIN ATTEMPT:", email);

    // First check hardcoded fallback (always works even if DB seed fails)
    if (email.trim() === "admin@library.com" && password.trim() === "admin123") {
      // Also try to upsert into DB so it shows in the list
      try {
        await Admin.findOneAndUpdate(
          { email: "admin@library.com" },
          { name: "Super Admin", email: "admin@library.com", password: "admin123", isSuper: true, createdBy: "system" },
          { upsert: true, new: true }
        );
      } catch (e) { /* ignore */ }
      return res.json({ success: true, admin: { name: "Super Admin", email: "admin@library.com", isSuper: true } });
    }

    // Check DB for other admins
    const admin = await Admin.findOne({ email: email.trim(), password: password.trim() });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    res.json({ success: true, admin: { _id: admin._id, name: admin.name, email: admin.email, isSuper: admin.isSuper } });
  } catch (err) {
    console.log("Login error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/admin/all
router.get("/all", async (req, res) => {
  try {
    // Ensure super admin exists in DB
    await Admin.findOneAndUpdate(
      { email: "admin@library.com" },
      { name: "Super Admin", email: "admin@library.com", password: "admin123", isSuper: true, createdBy: "system" },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    const admins = await Admin.find({}, "-password").sort({ createdAt: 1 });
    res.json(admins);
  } catch (err) {
    console.log("Get all admins error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

// POST /api/admin/create
router.post("/create", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }
    if (password.length < 4) {
      return res.status(400).json({ success: false, message: "Password must be at least 4 characters" });
    }

    const exists = await Admin.findOne({ email: email.trim().toLowerCase() });
    if (exists) {
      return res.status(400).json({ success: false, message: "An admin with this email already exists" });
    }

    const admin = new Admin({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password.trim(),
      createdBy: "admin",
      isSuper: false
    });
    await admin.save();

    console.log("✅ New admin created:", email);
    res.json({ success: true, admin: { _id: admin._id, name: admin.name, email: admin.email } });
  } catch (err) {
    console.log("Create admin error:", err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/admin/:id
router.delete("/:id", async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) return res.status(404).json({ success: false, message: "Admin not found" });
    if (admin.isSuper) return res.status(403).json({ success: false, message: "Cannot delete the super admin" });
    await Admin.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// PUT /api/admin/:id - update
router.put("/:id", async (req, res) => {
  try {
    const { name, password } = req.body;
    const update = {};
    if (name) update.name = name;
    if (password) update.password = password;
    await Admin.findByIdAndUpdate(req.params.id, update);
    res.json({ success: true });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;
