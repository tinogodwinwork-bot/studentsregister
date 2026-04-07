const mongoose = require("mongoose");

const ComplaintSchema = new mongoose.Schema({
  userId: String,
  userName: String,
  message: String,
  status: { type: String, default: "open" } // open, resolved
}, { timestamps: true });

module.exports = mongoose.model("Complaint", ComplaintSchema);
