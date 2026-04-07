const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");

// POST raise complaint (user → admin directly)
router.post("/raise", async (req, res) => {
  try {
    const complaint = new Complaint(req.body);
    await complaint.save();
    res.json({ success: true, complaint });
  } catch (err) { res.status(500).json(err); }
});

// GET all complaints (admin)
router.get("/all", async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) { res.status(500).json(err); }
});

// PATCH resolve complaint
router.patch("/resolve/:id", async (req, res) => {
  try {
    await Complaint.findByIdAndUpdate(req.params.id, { status: "resolved" });
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

module.exports = router;
