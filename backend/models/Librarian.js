const mongoose = require("mongoose");

const LibrarianSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  userId: String,
  password: String,
  status: { type: String, default: "active" }
}, { timestamps: true });

module.exports = mongoose.model("Librarian", LibrarianSchema);
