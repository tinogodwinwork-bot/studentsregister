const express = require("express");
const router = express.Router();
const Librarian = require("../models/Librarian");

// Generate librarian ID
const generateId = () => "LIB-" + Math.random().toString(36).substr(2, 6).toUpperCase();
const generatePass = () => Math.random().toString(36).substr(2, 8);

// POST login
router.post("/login", async (req, res) => {
  try {
    const { userId, password } = req.body;
    const lib = await Librarian.findOne({ userId, password });
    if (!lib) return res.status(401).json({ success: false, message: "Invalid credentials" });
    res.json({ success: true, librarian: lib });
  } catch (err) { res.status(500).json(err); }
});

// POST create librarian (admin action)
router.post("/create", async (req, res) => {
  try {
    const userId = generateId();
    const password = generatePass();
    const lib = new Librarian({ ...req.body, userId, password });
    await lib.save();
    res.json({ success: true, userId, password, librarian: lib });
  } catch (err) { res.status(500).json(err); }
});

// GET all librarians
router.get("/all", async (req, res) => {
  try {
    const libs = await Librarian.find();
    res.json(libs);
  } catch (err) { res.status(500).json(err); }
});

// DELETE librarian
router.delete("/:id", async (req, res) => {
  try {
    await Librarian.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) { res.status(500).json(err); }
});

module.exports = router;
