const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: String,
  author: String,
  category: String,
  publisher: String,
  publishYear: String,
  totalCopies: { type: Number, default: 1 },
  image: String
}, { timestamps: true });

module.exports = mongoose.model("Book", BookSchema);
