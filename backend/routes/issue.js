const express = require("express");
const router = express.Router();
const Issue = require("../models/Issue");
const BookRequest = require("../models/BookRequest");
const Book = require("../models/Book");

// POST issue a book (manual by librarian)
router.post("/", async (req, res) => {
  try {
    const { userId, bookId, dueDate } = req.body;

    // Fetch user name and book title from DB to ensure they're stored
    const User = require("../models/User");
    const user = await User.findById(userId).catch(() => null);
    const book = await Book.findById(bookId).catch(() => null);

    const issue = new Issue({
      userId,
      userName: user?.name || req.body.userName || "Unknown",
      bookId,
      bookTitle: book?.title || req.body.bookTitle || "Unknown Book",
      dueDate,
      issueDate: new Date()
    });
    await issue.save();
    res.json({ success: true, issue });
  } catch (err) { res.status(500).json(err); }
});

// POST user requests a book
router.post("/request", async (req, res) => {
  try {
    const request = new BookRequest(req.body);
    await request.save();
    res.json({ success: true, request });
  } catch (err) { res.status(500).json(err); }
});

// GET pending book requests
router.get("/pending-requests", async (req, res) => {
  try {
    const requests = await BookRequest.find({ status: "pending" });
    res.json(requests);
  } catch (err) { res.status(500).json(err); }
});

// POST accept book request → auto issue
router.post("/accept-request/:id", async (req, res) => {
  try {
    const request = await BookRequest.findByIdAndUpdate(req.params.id, { status: "accepted" }, { new: true });
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    const issue = new Issue({
      userId: request.userId,
      userName: request.userName,
      bookId: request.bookId,
      bookTitle: request.bookTitle,
      dueDate
    });
    await issue.save();
    res.json({ success: true, issue });
  } catch (err) { res.status(500).json(err); }
});

// GET all active issues
router.get("/active", async (req, res) => {
  try {
    const issues = await Issue.find({ returned: false });
    res.json(issues);
  } catch (err) { res.status(500).json(err); }
});

// POST return a book
router.post("/return/:id", async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    const today = new Date();
    let fine = 0;
    if (today > issue.dueDate) {
      const lateDays = Math.ceil((today - issue.dueDate) / (1000 * 60 * 60 * 24));
      fine = lateDays * 10;
    }
    issue.returned = true;
    issue.returnDate = today;
    issue.fine = fine;
    await issue.save();
    res.json({ success: true, issue });
  } catch (err) { res.status(500).json(err); }
});

// GET overdue summary
router.get("/overdue", async (req, res) => {
  try {
    const today = new Date();
    const overdue = await Issue.find({ returned: false, dueDate: { $lt: today } });
    let totalFine = 0;
    overdue.forEach(issue => {
      const lateDays = Math.ceil((today - issue.dueDate) / (1000 * 60 * 60 * 24));
      totalFine += lateDays * 10;
    });
    res.json({ overdueCount: overdue.length, totalFine });
  } catch (err) { res.status(500).json(err); }
});

// GET overdue details
router.get("/overdue-details", async (req, res) => {
  try {
    const today = new Date();
    const overdue = await Issue.find({ returned: false, dueDate: { $lt: today } });
    const result = overdue.map(issue => {
      const daysOverdue = Math.ceil((today - issue.dueDate) / (1000 * 60 * 60 * 24));
      return { ...issue.toObject(), daysOverdue, fine: daysOverdue * 10 };
    });
    res.json(result);
  } catch (err) { res.status(500).json(err); }
});

// POST collect fine
router.post("/collect-fine/:id", async (req, res) => {
  try {
    const today = new Date();
    const issue = await Issue.findById(req.params.id);
    const daysOverdue = Math.ceil((today - issue.dueDate) / (1000 * 60 * 60 * 24));
    issue.finePaid = daysOverdue * 10;
    issue.returned = true;
    issue.returnDate = today;
    await issue.save();
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// GET all history
router.get("/history", async (req, res) => {
  try {
    const history = await Issue.find().sort({ createdAt: -1 });
    res.json(history);
  } catch (err) { res.status(500).json(err); }
});

// GET user-specific history — search by both userId (ObjectId) and userName
router.get("/user-history/:userId", async (req, res) => {
  try {
    const mongoose = require("mongoose");
    const { userId } = req.params;

    let query = {};

    // Try ObjectId match first
    if (mongoose.Types.ObjectId.isValid(userId)) {
      query = { userId: new mongoose.Types.ObjectId(userId) };
    } else {
      query = { userName: { $regex: userId, $options: "i" } };
    }

    const history = await Issue.find(query).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) { res.status(500).json(err); }
});

// GET monthly analytics
router.get("/analytics/monthly", async (req, res) => {
  try {
    const issues = await Issue.find();
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const data = {};
    months.forEach(m => { data[m] = { issues: 0, fine: 0 }; });
    issues.forEach(issue => {
      const month = months[new Date(issue.issueDate || issue.createdAt).getMonth()];
      data[month].issues += 1;
      data[month].fine += issue.fine || 0;
    });
    res.json(months.map(m => ({ month: m, issues: data[m].issues, fine: data[m].fine })));
  } catch (err) { res.status(500).json(err); }
});

// GET recent activity
router.get("/activity/recent", async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 }).limit(5);
    res.json(issues.map(i => ({
      student: i.userName || i.student || "User",
      book: i.bookTitle || i.book || "Book",
      returned: i.returned
    })));
  } catch (err) { res.status(500).json(err); }
});

// Legacy routes
router.post("/issue", async (req, res) => {
  try {
    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 7);
    const issue = new Issue({ student: req.body.student, book: req.body.book, issueDate: today, dueDate });
    await issue.save();
    res.json(issue);
  } catch (err) { res.status(500).json(err); }
});

router.patch("/return/:id", async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    const today = new Date();
    let fine = 0;
    if (today > issue.dueDate) {
      const lateDays = Math.ceil((today - issue.dueDate) / (1000 * 60 * 60 * 24));
      fine = lateDays * 10;
    }
    issue.returned = true;
    issue.fine = fine;
    await issue.save();
    res.json(issue);
  } catch (err) { res.status(500).json(err); }
});

module.exports = router;
