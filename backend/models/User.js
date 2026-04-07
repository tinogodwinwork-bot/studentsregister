const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  password: String,
  userId: String,
  role: { type: String, default: "user" },
  status: { type: String, default: "pending" } // pending, approved, rejected
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
