const mongoose = require("mongoose");

const BookRequestSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userName: String,
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  bookTitle: String,
  status: { type: String, default: "pending" } // pending, accepted, rejected
}, { timestamps: true });

module.exports = mongoose.model("BookRequest", BookRequestSchema);
