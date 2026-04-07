import { useEffect, useState } from "react";
import axios from "axios";
import LibrarianSidebar from "../../components/librarian/LibrarianSidebar";
import { useAuth } from "../../context/AuthContext";
import { BookUp, Send, MessageSquare } from "lucide-react";

const inputStyle = { background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none", width: "100%", padding: "12px 16px", borderRadius: "12px" };

// ── ISSUE BOOK ──────────────────────────────────────────
export function IssueBook() {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ userId: "", bookId: "", dueDate: "" });
  const [pendingRequests, setPendingRequests] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [u, b, req] = await Promise.all([
          axios.get("http://localhost:5001/api/user/all"),
          axios.get("http://localhost:5001/api/books"),
          axios.get("http://localhost:5001/api/issue/pending-requests"),
        ]);
        setUsers(u.data); setBooks(b.data); setPendingRequests(req.data);
      } catch { }
    };
    load();
  }, []);

  const handleIssue = async () => {
    if (!form.userId || !form.bookId || !form.dueDate) { alert("Fill all fields"); return; }
    try { await axios.post("http://localhost:5001/api/issue", form); alert("Book issued!"); setForm({ userId: "", bookId: "", dueDate: "" }); } catch { alert("Issue failed"); }
  };

  const handleAccept = async (reqId) => {
    try { await axios.post(`http://localhost:5001/api/issue/accept-request/${reqId}`); setPendingRequests(pendingRequests.filter(r => r._id !== reqId)); alert("Accepted!"); } catch { alert("Failed"); }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <LibrarianSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Issue Book</h1>
          <p className="text-slate-400 text-sm mt-0.5">Issue a book to a registered user</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Manual Issue */}
          <div className="p-4 md:p-6 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(14,165,233,0.2)" }}>
            <div className="flex items-center gap-3 mb-5"><BookUp size={20} color="#38bdf8" /><h2 className="text-white font-semibold">Manual Issue</h2></div>
            <div className="space-y-4">
              {[{ label: "Select User", key: "userId", options: users.map(u => ({ val: u._id, label: `${u.name} (${u.userId})` })) },
                { label: "Select Book", key: "bookId", options: books.map(b => ({ val: b._id, label: `${b.title} — ${b.author}` })) }
              ].map(({ label, key, options }) => (
                <div key={key}>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">{label}</label>
                  <select style={inputStyle} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}>
                    <option value="">-- Choose --</option>
                    {options.map(o => <option key={o.val} value={o.val}>{o.label}</option>)}
                  </select>
                </div>
              ))}
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">Due Date</label>
                <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} style={inputStyle} />
              </div>
              <button onClick={handleIssue}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white"
                style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)" }}>
                <Send size={15} /> Issue Book
              </button>
            </div>
          </div>

          {/* Pending Requests */}
          <div className="p-4 md:p-6 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h2 className="text-white font-semibold mb-4">User Book Requests ({pendingRequests.length})</h2>
            {pendingRequests.length === 0 ? (
              <p className="text-slate-500 text-sm text-center py-8">No pending requests</p>
            ) : (
              <div className="space-y-3">
                {pendingRequests.map((req) => (
                  <div key={req._id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(15,23,42,0.5)" }}>
                    <div>
                      <p className="text-white text-sm font-medium">{req.userName}</p>
                      <p className="text-slate-400 text-xs mt-0.5">Wants: <span className="text-sky-400">{req.bookTitle}</span></p>
                    </div>
                    <button onClick={() => handleAccept(req._id)}
                      className="px-3 py-2 rounded-lg text-xs font-medium text-white flex-shrink-0"
                      style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)" }}>Accept</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// ── RETURN BOOK ──────────────────────────────────────────
export function ReturnBook() {
  const [issues, setIssues] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5001/api/issue/active").then(r => setIssues(r.data)).catch(() => {});
  }, []);

  const handleReturn = async (id) => {
    try { await axios.post(`http://localhost:5001/api/issue/return/${id}`); setIssues(issues.filter(i => i._id !== id)); alert("Returned!"); } catch { alert("Return failed"); }
  };

  const filtered = issues.filter(i =>
    i.userName?.toLowerCase().includes(search.toLowerCase()) ||
    i.bookTitle?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <LibrarianSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Return Book</h1>
          <p className="text-slate-400 text-sm mt-0.5">{issues.length} books currently issued</p>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by user or book..."
          className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none mb-4"
          style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.08)" }} />

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {filtered.length === 0 ? <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No active issues</div>
          : filtered.map(issue => {
            const isOverdue = new Date(issue.dueDate) < new Date();
            return (
              <div key={issue._id} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-white font-semibold text-sm">{issue.bookTitle}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{issue.userName}</p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      <span className="text-xs text-slate-500">Due: {new Date(issue.dueDate).toLocaleDateString()}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: isOverdue ? "rgba(239,68,68,0.15)" : "rgba(14,165,233,0.15)", color: isOverdue ? "#f87171" : "#38bdf8" }}>
                        {isOverdue ? "Overdue" : "Active"}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => handleReturn(issue._id)}
                    className="flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium text-white"
                    style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)" }}>Return</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block rounded-2xl overflow-hidden" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "rgba(14,165,233,0.08)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["User", "Book", "Issue Date", "Due Date", "Status", "Action"].map(h => (
                  <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? <tr><td colSpan={6} className="text-center py-12 text-slate-500">No active issues</td></tr>
              : filtered.map(issue => {
                const isOverdue = new Date(issue.dueDate) < new Date();
                return (
                  <tr key={issue._id} className="border-b hover:bg-white/5 transition-colors" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                    <td className="px-6 py-4 text-white text-sm">{issue.userName}</td>
                    <td className="px-6 py-4 text-slate-300 text-sm">{issue.bookTitle}</td>
                    <td className="px-6 py-4 text-slate-400 text-xs">{new Date(issue.issueDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-slate-400 text-xs">{new Date(issue.dueDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4"><span className="text-xs px-3 py-1 rounded-full" style={{ background: isOverdue ? "rgba(239,68,68,0.15)" : "rgba(14,165,233,0.15)", color: isOverdue ? "#f87171" : "#38bdf8" }}>{isOverdue ? "Overdue" : "Active"}</span></td>
                    <td className="px-6 py-4"><button onClick={() => handleReturn(issue._id)} className="px-4 py-2 rounded-lg text-xs font-medium text-white" style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)" }}>Mark Returned</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

// ── FINE PAYMENT ──────────────────────────────────────────
export function FinePayment() {
  const [fines, setFines] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/api/issue/overdue-details").then(r => setFines(r.data)).catch(() => {});
  }, []);

  const handleCollect = async (id) => {
    try { await axios.post(`http://localhost:5001/api/issue/collect-fine/${id}`); setFines(fines.filter(f => f._id !== id)); alert("Fine collected!"); } catch { alert("Failed"); }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <LibrarianSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Fine / Payment</h1>
          <p className="text-slate-400 text-sm mt-0.5">Collect overdue fines from users</p>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {fines.length === 0 ? <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No pending fines 🎉</div>
          : fines.map(f => (
            <div key={f._id} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-white font-semibold text-sm">{f.userName}</p>
                  <p className="text-slate-400 text-xs">{f.bookTitle}</p>
                  <div className="flex gap-3 mt-2">
                    <span className="text-red-400 text-xs">{f.daysOverdue} days overdue</span>
                    <span className="text-yellow-400 text-sm font-bold">₹{f.fine}</span>
                  </div>
                </div>
                <button onClick={() => handleCollect(f._id)}
                  className="flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium text-white"
                  style={{ background: "rgba(245,158,11,0.2)", border: "1px solid rgba(245,158,11,0.3)" }}>Collect</button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block rounded-2xl overflow-hidden" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "rgba(245,158,11,0.08)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["User", "Book", "Due Date", "Days Overdue", "Fine (₹)", "Action"].map(h => (
                  <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fines.length === 0 ? <tr><td colSpan={6} className="text-center py-12 text-slate-500">No pending fines 🎉</td></tr>
              : fines.map(f => (
                <tr key={f._id} className="border-b hover:bg-white/5" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <td className="px-6 py-4 text-white text-sm">{f.userName}</td>
                  <td className="px-6 py-4 text-slate-300 text-sm">{f.bookTitle}</td>
                  <td className="px-6 py-4 text-slate-400 text-xs">{new Date(f.dueDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-red-400 text-sm font-semibold">{f.daysOverdue}</td>
                  <td className="px-6 py-4 text-yellow-400 text-sm font-bold">₹{f.fine}</td>
                  <td className="px-6 py-4"><button onClick={() => handleCollect(f._id)} className="px-4 py-2 rounded-lg text-xs font-medium text-white" style={{ background: "rgba(245,158,11,0.2)", border: "1px solid rgba(245,158,11,0.3)" }}>Collect Fine</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

// ── BOOKS HISTORY ──────────────────────────────────────────
export function BooksHistory() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5001/api/issue/history").then(r => setHistory(r.data)).catch(() => {});
  }, []);

  const filtered = history.filter(h =>
    h.userName?.toLowerCase().includes(search.toLowerCase()) ||
    h.bookTitle?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <LibrarianSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Books History</h1>
          <p className="text-slate-400 text-sm mt-0.5">Complete issue & return history</p>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..."
          className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none mb-4"
          style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.08)" }} />

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {filtered.length === 0 ? <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No history found</div>
          : filtered.map((h, i) => (
            <div key={i} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-white font-semibold text-sm">{h.bookTitle}</p>
                  <p className="text-slate-400 text-xs">{h.userName}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-slate-500 text-xs">Issued: {new Date(h.issueDate).toLocaleDateString()}</span>
                    {h.returnDate && <span className="text-slate-500 text-xs">Returned: {new Date(h.returnDate).toLocaleDateString()}</span>}
                    {h.finePaid ? <span className="text-yellow-400 text-xs font-medium">Fine: ₹{h.finePaid}</span> : null}
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full flex-shrink-0"
                  style={{ background: h.returned ? "rgba(16,185,129,0.15)" : "rgba(14,165,233,0.15)", color: h.returned ? "#34d399" : "#38bdf8" }}>
                  {h.returned ? "Returned" : "Active"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block rounded-2xl overflow-hidden" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "rgba(14,165,233,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["User", "Book", "Issued", "Due", "Returned", "Fine Paid", "Status"].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? <tr><td colSpan={7} className="text-center py-12 text-slate-500">No history found</td></tr>
              : filtered.map((h, i) => (
                <tr key={i} className="border-b hover:bg-white/5" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <td className="px-5 py-4 text-white text-sm">{h.userName}</td>
                  <td className="px-5 py-4 text-slate-300 text-sm">{h.bookTitle}</td>
                  <td className="px-5 py-4 text-slate-400 text-xs">{new Date(h.issueDate).toLocaleDateString()}</td>
                  <td className="px-5 py-4 text-slate-400 text-xs">{new Date(h.dueDate).toLocaleDateString()}</td>
                  <td className="px-5 py-4 text-slate-400 text-xs">{h.returnDate ? new Date(h.returnDate).toLocaleDateString() : "—"}</td>
                  <td className="px-5 py-4 text-yellow-400 text-sm">{h.finePaid ? `₹${h.finePaid}` : "—"}</td>
                  <td className="px-5 py-4"><span className="text-xs px-3 py-1 rounded-full" style={{ background: h.returned ? "rgba(16,185,129,0.15)" : "rgba(14,165,233,0.15)", color: h.returned ? "#34d399" : "#38bdf8" }}>{h.returned ? "Returned" : "Active"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

// ── LIBRARIAN COMPLAINTS ──────────────────────────────────────────
export function LibrarianComplaints() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/api/complaint/all").then(r => setComplaints(r.data)).catch(() => {});
  }, []);

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <LibrarianSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Complaints</h1>
          <p className="text-slate-400 text-sm mt-0.5">Complaints raised by users (sent to admin)</p>
        </div>
        <div className="space-y-3">
          {complaints.length === 0 ? (
            <div className="text-center py-16 rounded-2xl" style={{ background: "rgba(30,41,59,0.5)" }}>
              <MessageSquare size={36} color="#334155" className="mx-auto mb-3" />
              <p className="text-slate-500">No complaints raised yet</p>
            </div>
          ) : complaints.map((c) => (
            <div key={c._id} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center flex-wrap gap-2 mb-2">
                <span className="text-white font-medium text-sm">{c.userName}</span>
                <span className="text-slate-400 text-xs">{new Date(c.createdAt).toLocaleDateString()}</span>
                <span className="text-xs px-2 py-0.5 rounded-full ml-auto"
                  style={{ background: c.status === "resolved" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)", color: c.status === "resolved" ? "#34d399" : "#f87171" }}>
                  {c.status === "resolved" ? "Resolved" : "Open"}
                </span>
              </div>
              <p className="text-slate-300 text-sm">{c.message}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
