# Backend API Endpoints Required

## Admin
- POST /api/admin/login          → { email, password } → { success: true }

## Librarian
- POST /api/librarian/login      → { userId, password } → { success, librarian: { _id, name, userId } }
- POST /api/librarian/create     → { name, email, phone } → { userId, password }
- GET  /api/librarian/all        → [ { _id, name, email, phone, userId } ]
- DELETE /api/librarian/:id

## User
- POST /api/user/register-request  → { name, email, phone }
- GET  /api/user/pending-requests  → [ { _id, name, email, phone, status, createdAt } ]
- POST /api/user/approve/:id       → returns { userId, password }
- POST /api/user/reject/:id
- POST /api/user/login             → { userId, password } → { success, user: { _id, name, userId } }
- GET  /api/user/all               → [ { _id, name, userId, email } ]
- GET  /api/user/profile/:id       → { name, email, phone, userId, createdAt }

## Books
- GET  /api/books                  → [ { _id, title, author, category, publisher, publishYear, totalCopies } ]
- POST /api/books                  → { title, author, category, publisher, publishYear, totalCopies }
- PUT  /api/books/:id              → (same fields)
- DELETE /api/books/:id
- GET  /api/books/stats            → { totalBooks, issuedBooks, returnedBooks }

## Issue
- POST /api/issue                         → { userId, bookId, dueDate }
- POST /api/issue/request                 → { userId, bookId, userName, bookTitle }
- GET  /api/issue/pending-requests        → [ { _id, userName, bookTitle, userId, bookId } ]
- POST /api/issue/accept-request/:id
- GET  /api/issue/active                  → [ { _id, userName, bookTitle, issueDate, dueDate } ]
- POST /api/issue/return/:issueId
- GET  /api/issue/overdue                 → { overdueCount, totalFine }
- GET  /api/issue/overdue-details         → [ { _id, userName, bookTitle, dueDate, daysOverdue, fine } ]
- POST /api/issue/collect-fine/:id
- GET  /api/issue/history                 → all issue records
- GET  /api/issue/user-history/:userId    → user specific history
- GET  /api/issue/analytics/monthly       → [ { month, issues, fine } ]
- GET  /api/issue/activity/recent         → [ { student, book, returned } ]

## Complaint
- POST /api/complaint/raise               → { userId, userName, message }
- GET  /api/complaint/all                 → [ { _id, userName, message, status, createdAt } ]
- PATCH /api/complaint/resolve/:id
