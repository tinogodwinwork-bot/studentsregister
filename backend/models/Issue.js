const mongoose = require("mongoose");

const IssueSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userName: String,
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  bookTitle: String,
  issueDate: { type: Date, default: Date.now },
  dueDate: Date,
  returnDate: Date,
  returned: { type: Boolean, default: false },
  fine: { type: Number, default: 0 },
  finePaid: { type: Number, default: 0 },
  status: { type: String, default: "active" },
  // legacy fields
  student: String,
  book: String
}, { timestamps: true });

module.exports = mongoose.model("Issue", IssueSchema);
