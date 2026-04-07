const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const adminRoutes = require("./routes/admin");
const bookRoutes = require("./routes/books");
const issueRoutes = require("./routes/issue");
const studentRoutes = require("./routes/students");
const userRoutes = require("./routes/users");
const librarianRoutes = require("./routes/librarian");
const complaintRoutes = require("./routes/complaint");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/issue", issueRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/user", userRoutes);
app.use("/api/librarian", librarianRoutes);
app.use("/api/complaint", complaintRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/library")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB Error:", err));

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
