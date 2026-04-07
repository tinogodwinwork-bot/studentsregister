import { useEffect, useState } from "react";
import axios from "axios";
import UserSidebar from "../../components/user/UserSidebar";
import { useAuth } from "../../context/AuthContext";
import { User, BookMarked, Send, MessageSquare } from "lucide-react";

// ── USER PROFILE ──────────────────────────────────────────
export function UserProfile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user?._id) return;
    axios.get(`http://localhost:5001/api/user/profile/${user._id}`).then(r => setProfile(r.data)).catch(() => {});
  }, [user]);

  const data = profile || user || {};

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <UserSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5"><h1 className="text-xl md:text-2xl font-bold text-white">My Profile</h1></div>
        <div className="max-w-lg mx-auto md:mx-0">
          <div className="p-6 rounded-2xl text-center mb-4" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(16,185,129,0.2)" }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: "rgba(16,185,129,0.2)" }}>
              <User size={30} color="#34d399" />
            </div>
            <h2 className="text-xl font-bold text-white">{data.name || "User"}</h2>
            <p className="text-emerald-400 font-mono text-sm mt-1">{data.userId || "—"}</p>
            <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}>Active Member</span>
          </div>
          <div className="p-5 rounded-2xl space-y-3" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
            {[{ label: "Email", value: data.email }, { label: "Phone", value: data.phone },
              { label: "Member Since", value: data.createdAt ? new Date(data.createdAt).toLocaleDateString() : "—" }
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-2 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <span className="text-slate-400 text-sm">{label}</span>
                <span className="text-white text-sm font-medium">{value || "—"}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

// ── BOOK DETAILS ──────────────────────────────────────────
export function UserBooks() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [requesting, setRequesting] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5001/api/books").then(r => setBooks(r.data)).catch(() => {});
  }, []);

  const handleRequest = async (bookId, bookTitle) => {
    if (!user?._id) { alert("Please login"); return; }
    setRequesting(bookId);
    try {
      await axios.post("http://localhost:5001/api/issue/request", { userId: user._id, bookId, userName: user.name, bookTitle });
      alert("Request sent to librarian!");
    } catch { alert("Request failed."); } finally { setRequesting(null); }
  };

  const filtered = books.filter(b =>
    b.title?.toLowerCase().includes(search.toLowerCase()) ||
    b.author?.toLowerCase().includes(search.toLowerCase()) ||
    b.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <UserSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Book Details</h1>
          <p className="text-slate-400 text-sm mt-0.5">Browse and request books</p>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search books..."
          className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none mb-4"
          style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.08)" }} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(book => (
            <div key={book._id} className="p-4 rounded-2xl hover:-translate-y-1 transition-transform duration-200"
              style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: "rgba(16,185,129,0.15)" }}>
                <BookMarked size={20} color="#34d399" />
              </div>
              <h3 className="text-white font-semibold text-sm mb-0.5">{book.title}</h3>
              <p className="text-slate-400 text-xs">{book.author}</p>
              <p className="text-slate-500 text-xs mb-3">{book.category || "General"}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(16,185,129,0.1)", color: "#34d399" }}>
                  {book.totalCopies ? `${book.totalCopies} copies` : "Available"}
                </span>
                <button onClick={() => handleRequest(book._id, book.title)} disabled={requesting === book._id}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-white"
                  style={{ background: requesting === book._id ? "#334155" : "linear-gradient(135deg,#10b981,#059669)" }}>
                  <Send size={11} /> {requesting === book._id ? "Sending..." : "Request"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// ── MY HISTORY ──────────────────────────────────────────
export function UserHistory() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!user?._id) return;
    axios.get(`http://localhost:5001/api/issue/user-history/${user._id}`).then(r => setHistory(r.data)).catch(() => {});
  }, [user]);

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <UserSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">My History</h1>
          <p className="text-slate-400 text-sm mt-0.5">Your book issue & return history</p>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {history.length === 0 ? <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No history yet</div>
          : history.map((h, i) => (
            <div key={i} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-white font-semibold text-sm">{h.bookTitle || h.book || "Unknown Book"}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-slate-500 text-xs">Issued: {new Date(h.issueDate).toLocaleDateString()}</span>
                    <span className="text-slate-500 text-xs">Due: {new Date(h.dueDate).toLocaleDateString()}</span>
                    {h.returnDate && <span className="text-slate-500 text-xs">Returned: {new Date(h.returnDate).toLocaleDateString()}</span>}
                    {h.finePaid ? <span className="text-yellow-400 text-xs">Fine: ₹{h.finePaid}</span> : null}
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
              <tr style={{ background: "rgba(16,185,129,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Book", "Issued On", "Due Date", "Returned On", "Fine", "Status"].map(h => (
                  <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? <tr><td colSpan={6} className="text-center py-12 text-slate-500">No history yet</td></tr>
              : history.map((h, i) => (
                <tr key={i} className="border-b hover:bg-white/5" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <td className="px-6 py-4 text-white text-sm font-medium">{h.bookTitle || h.book || "—"}</td>
                  <td className="px-6 py-4 text-slate-400 text-xs">{new Date(h.issueDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-slate-400 text-xs">{new Date(h.dueDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-slate-400 text-xs">{h.returnDate ? new Date(h.returnDate).toLocaleDateString() : "—"}</td>
                  <td className="px-6 py-4 text-yellow-400 text-sm">{h.finePaid ? `₹${h.finePaid}` : "—"}</td>
                  <td className="px-6 py-4"><span className="text-xs px-3 py-1 rounded-full" style={{ background: h.returned ? "rgba(16,185,129,0.15)" : "rgba(14,165,233,0.15)", color: h.returned ? "#34d399" : "#38bdf8" }}>{h.returned ? "Returned" : "Active"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

// ── RAISE COMPLAINT ──────────────────────────────────────────
export function RaiseComplaint() {
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message.trim()) { alert("Write your complaint first"); return; }
    setLoading(true);
    try {
      await axios.post("http://localhost:5001/api/complaint/raise", { userId: user?._id, userName: user?.name, message });
      setSubmitted(true); setMessage("");
    } catch { alert("Failed to submit complaint"); } finally { setLoading(false); }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <UserSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Raise Complaint</h1>
          <p className="text-slate-400 text-sm mt-0.5">Your complaint will be sent directly to the admin</p>
        </div>
        <div className="max-w-xl mx-auto md:mx-0">
          {submitted ? (
            <div className="text-center p-8 rounded-2xl" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-white font-semibold text-lg">Complaint Submitted!</h3>
              <p className="text-slate-400 text-sm mt-2">Your complaint has been sent to the admin. They'll review it shortly.</p>
              <button onClick={() => setSubmitted(false)} className="mt-4 text-sm font-medium" style={{ color: "#34d399" }}>Submit Another →</button>
            </div>
          ) : (
            <div className="p-5 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(16,185,129,0.2)" }}>
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare size={20} color="#34d399" />
                <h2 className="text-white font-semibold">Write Your Complaint</h2>
              </div>
              <div className="mb-3">
                <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">Your Name</label>
                <div className="px-4 py-3 rounded-xl text-slate-300 text-sm" style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  {user?.name || "User"}
                </div>
              </div>
              <div className="mb-4">
                <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">Complaint Message</label>
                <textarea value={message} onChange={e => setMessage(e.target.value)}
                  placeholder="Describe your complaint in detail..." rows={5}
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none resize-none"
                  style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)" }} />
              </div>
              <button onClick={handleSubmit} disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white"
                style={{ background: loading ? "#334155" : "linear-gradient(135deg,#10b981,#059669)", boxShadow: loading ? "none" : "0 4px 15px rgba(16,185,129,0.35)" }}>
                <Send size={15} /> {loading ? "Submitting..." : "Submit Complaint to Admin"}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
