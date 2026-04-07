const mongoose = require("mongoose");

const AdminSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, default: "admin" },
  createdBy: { type: String, default: "system" },
  isSuper: { type: Boolean, default: false }
}, { timestamps: true });

// Index for faster lookups but not strict unique to avoid upsert issues
AdminSchema.index({ email: 1 });

module.exports = mongoose.model("Admin", AdminSchema);
