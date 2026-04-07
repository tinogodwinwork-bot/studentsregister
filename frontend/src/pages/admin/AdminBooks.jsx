import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

const EMPTY = { title: "", author: "", category: "", publisher: "", publishYear: "", totalCopies: "" };

const FIELDS = [
  { key: "title", label: "Book Title *", placeholder: "Enter title" },
  { key: "author", label: "Author Name *", placeholder: "Enter author" },
  { key: "category", label: "Category", placeholder: "e.g. Fiction" },
  { key: "publisher", label: "Publisher", placeholder: "Publisher name" },
  { key: "publishYear", label: "Publish Year", placeholder: "e.g. 2023", type: "number" },
  { key: "totalCopies", label: "Total Copies", placeholder: "e.g. 5", type: "number" },
];

const inputStyle = { background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)" };

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    try { const res = await axios.get("http://localhost:5001/api/books"); setBooks(res.data); } catch { }
  };
  useEffect(() => { fetchBooks(); }, []);

  const handleSave = async () => {
    if (!form.title || !form.author) { alert("Fill required fields"); return; }
    try {
      if (editId) await axios.put(`http://localhost:5001/api/books/${editId}`, form);
      else await axios.post("http://localhost:5001/api/books", form);
      setForm(EMPTY); setEditId(null); setShowForm(false); fetchBooks();
    } catch { alert("Save failed"); }
  };

  const handleEdit = (book) => {
    setForm({ title: book.title, author: book.author, category: book.category || "",
      publisher: book.publisher || "", publishYear: book.publishYear || "", totalCopies: book.totalCopies || "" });
    setEditId(book._id); setShowForm(true); window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this book?")) return;
    try { await axios.delete(`http://localhost:5001/api/books/${id}`); fetchBooks(); } catch { alert("Delete failed"); }
  };

  const filtered = books.filter((b) =>
    b.title?.toLowerCase().includes(search.toLowerCase()) ||
    b.author?.toLowerCase().includes(search.toLowerCase()) ||
    b.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <AdminSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">Book Management</h1>
            <p className="text-slate-400 text-sm mt-0.5">{books.length} books in library</p>
          </div>
          <button onClick={() => { setShowForm(!showForm); setForm(EMPTY); setEditId(null); }}
            className="flex items-center gap-2 px-3 md:px-4 py-2.5 rounded-xl font-medium text-sm text-white"
            style={{ background: "linear-gradient(135deg,#6366f1,#4f46e5)", boxShadow: "0 4px 15px rgba(99,102,241,0.4)" }}>
            <Plus size={16} /> <span className="hidden sm:inline">Add Book</span>
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="mb-5 p-4 md:p-6 rounded-2xl" style={{ background: "rgba(30,41,59,0.9)", border: "1px solid rgba(99,102,241,0.25)" }}>
            <h3 className="text-white font-semibold mb-4">{editId ? "Edit Book" : "Add New Book"}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              {FIELDS.map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">{label}</label>
                  <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder} type={type || "text"}
                    className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none" style={inputStyle} />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={handleSave}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white"
                style={{ background: "linear-gradient(135deg,#6366f1,#4f46e5)" }}>
                <Check size={14} /> {editId ? "Update" : "Add Book"}
              </button>
              <button onClick={() => { setShowForm(false); setForm(EMPTY); setEditId(null); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-slate-400"
                style={{ background: "rgba(15,23,42,0.6)" }}>
                <X size={14} /> Cancel
              </button>
            </div>
          </div>
        )}

        {/* Search */}
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, author or category..."
          className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none mb-4"
          style={inputStyle} />

        {/* MOBILE: Card layout */}
        <div className="md:hidden space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No books found</div>
          ) : filtered.map((book) => (
            <div key={book._id} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <p className="text-white font-semibold text-sm">{book.title}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{book.author}</p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => handleEdit(book)} className="p-2 rounded-lg" style={{ background: "rgba(99,102,241,0.15)" }}>
                    <Pencil size={13} color="#a5b4fc" />
                  </button>
                  <button onClick={() => handleDelete(book._id)} className="p-2 rounded-lg" style={{ background: "rgba(239,68,68,0.15)" }}>
                    <Trash2 size={13} color="#f87171" />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {book.category && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc" }}>{book.category}</span>}
                {book.publishYear && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)", color: "#64748b" }}>{book.publishYear}</span>}
                {book.totalCopies && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(16,185,129,0.1)", color: "#34d399" }}>{book.totalCopies} copies</span>}
              </div>
              {book.publisher && <p className="text-slate-500 text-xs mt-1">{book.publisher}</p>}
            </div>
          ))}
        </div>

        {/* DESKTOP: Table layout */}
        <div className="hidden md:block rounded-2xl overflow-hidden" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "rgba(99,102,241,0.08)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Title", "Author", "Category", "Publisher", "Year", "Copies", "Actions"].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-12 text-slate-500">No books found</td></tr>
              ) : filtered.map((book) => (
                <tr key={book._id} className="border-b hover:bg-white/5 transition-colors" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <td className="px-5 py-4 text-white text-sm font-medium">{book.title}</td>
                  <td className="px-5 py-4 text-slate-300 text-sm">{book.author}</td>
                  <td className="px-5 py-4 text-slate-400 text-sm">{book.category || "—"}</td>
                  <td className="px-5 py-4 text-slate-400 text-sm">{book.publisher || "—"}</td>
                  <td className="px-5 py-4 text-slate-400 text-sm">{book.publishYear || "—"}</td>
                  <td className="px-5 py-4 text-slate-300 text-sm">{book.totalCopies || "—"}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(book)} className="p-2 rounded-lg hover:bg-indigo-500/20"><Pencil size={14} color="#a5b4fc" /></button>
                      <button onClick={() => handleDelete(book._id)} className="p-2 rounded-lg hover:bg-red-500/20"><Trash2 size={14} color="#f87171" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
