import { useEffect, useState } from "react";
import axios from "axios";
import LibrarianSidebar from "../../components/librarian/LibrarianSidebar";
import { Plus, Pencil, Trash2, Check, X, Save } from "lucide-react";

const EMPTY = { title: "", author: "", category: "", publisher: "", publishYear: "", totalCopies: "" };
const COLS = ["title", "author", "category", "publisher", "publishYear", "totalCopies"];
const LABELS = ["Book Title *", "Author *", "Category", "Publisher", "Year", "Copies"];
const inputStyle = { background: "rgba(15,23,42,0.9)", border: "1px solid rgba(14,165,233,0.3)", color: "#fff", width: "100%", padding: "10px 12px", borderRadius: "10px", outline: "none", fontSize: "13px" };

export default function ManageBooks() {
  const [books, setBooks] = useState([]);
  const [addingRow, setAddingRow] = useState(false);
  const [newRow, setNewRow] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [editRow, setEditRow] = useState(EMPTY);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchBooks = async () => { try { const r = await axios.get("http://localhost:5001/api/books"); setBooks(r.data); } catch { } };
  useEffect(() => { fetchBooks(); }, []);

  const handleAddRow = async () => {
    if (!newRow.title || !newRow.author) { alert("Title and Author required"); return; }
    setSaving(true);
    try { await axios.post("http://localhost:5001/api/books", newRow); setNewRow(EMPTY); setAddingRow(false); fetchBooks(); }
    catch { alert("Failed to add book"); } finally { setSaving(false); }
  };

  const saveEdit = async () => {
    try { await axios.put(`http://localhost:5001/api/books/${editId}`, editRow); setEditId(null); fetchBooks(); }
    catch { alert("Update failed"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this book?")) return;
    try { await axios.delete(`http://localhost:5001/api/books/${id}`); fetchBooks(); } catch { alert("Delete failed"); }
  };

  const filtered = books.filter(b =>
    b.title?.toLowerCase().includes(search.toLowerCase()) ||
    b.author?.toLowerCase().includes(search.toLowerCase()) ||
    b.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <LibrarianSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">Manage Books</h1>
            <p className="text-slate-400 text-sm mt-0.5">{books.length} books</p>
          </div>
          <button onClick={() => { setAddingRow(true); setEditId(null); }}
            className="flex items-center gap-2 px-3 md:px-4 py-2.5 rounded-xl font-medium text-sm text-white"
            style={{ background: "linear-gradient(135deg,#0ea5e9,#0284c7)", boxShadow: "0 4px 15px rgba(14,165,233,0.35)" }}>
            <Plus size={16} /> <span className="hidden sm:inline">Add New Row</span>
          </button>
        </div>

        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search books..."
          className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none mb-4"
          style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.08)" }} />

        {/* Add new book form (mobile-friendly) */}
        {addingRow && (
          <div className="mb-4 p-4 rounded-2xl" style={{ background: "rgba(14,165,233,0.06)", border: "1px solid rgba(14,165,233,0.2)" }}>
            <h3 className="text-sky-400 font-semibold text-sm mb-3">Add New Book</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-3">
              {COLS.map((col, i) => (
                <div key={col}>
                  <label className="text-xs text-slate-400 block mb-1">{LABELS[i]}</label>
                  <input value={newRow[col]} onChange={e => setNewRow({ ...newRow, [col]: e.target.value })}
                    placeholder={LABELS[i]} type={col === "publishYear" || col === "totalCopies" ? "number" : "text"}
                    style={inputStyle} />
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={handleAddRow} disabled={saving}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-white"
                style={{ background: "rgba(16,185,129,0.25)", border: "1px solid rgba(16,185,129,0.3)" }}>
                <Save size={12} /> {saving ? "Saving..." : "Save"}
              </button>
              <button onClick={() => { setAddingRow(false); setNewRow(EMPTY); }}
                className="p-2 rounded-lg hover:bg-red-500/20"><X size={14} color="#f87171" /></button>
            </div>
          </div>
        )}

        {/* MOBILE: Cards */}
        <div className="md:hidden space-y-3">
          {filtered.length === 0 ? <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No books found</div>
          : filtered.map((book) => (
            <div key={book._id} className="rounded-2xl overflow-hidden" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              {editId === book._id ? (
                <div className="p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                    {COLS.map((col, i) => (
                      <input key={col} value={editRow[col]} onChange={e => setEditRow({ ...editRow, [col]: e.target.value })}
                        placeholder={LABELS[i]} type={col === "publishYear" || col === "totalCopies" ? "number" : "text"}
                        style={inputStyle} />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={saveEdit} className="p-2 rounded-lg" style={{ background: "rgba(16,185,129,0.2)" }}><Check size={14} color="#34d399" /></button>
                    <button onClick={() => setEditId(null)} className="p-2 rounded-lg" style={{ background: "rgba(239,68,68,0.15)" }}><X size={14} color="#f87171" /></button>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-white font-semibold text-sm">{book.title}</p>
                      <p className="text-slate-400 text-xs">{book.author}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {book.category && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(14,165,233,0.1)", color: "#38bdf8" }}>{book.category}</span>}
                        {book.publishYear && <span className="text-xs text-slate-500">{book.publishYear}</span>}
                        {book.totalCopies && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(16,185,129,0.1)", color: "#34d399" }}>{book.totalCopies} copies</span>}
                      </div>
                      {book.publisher && <p className="text-slate-600 text-xs mt-1">{book.publisher}</p>}
                    </div>
                    <div className="flex gap-1">
                      <button onClick={() => { setEditId(book._id); setEditRow({ title: book.title, author: book.author, category: book.category || "", publisher: book.publisher || "", publishYear: book.publishYear || "", totalCopies: book.totalCopies || "" }); }}
                        className="p-2 rounded-lg" style={{ background: "rgba(14,165,233,0.15)" }}><Pencil size={13} color="#7dd3fc" /></button>
                      <button onClick={() => handleDelete(book._id)} className="p-2 rounded-lg" style={{ background: "rgba(239,68,68,0.15)" }}><Trash2 size={13} color="#f87171" /></button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* DESKTOP: Table */}
        <div className="hidden md:block rounded-2xl overflow-auto" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <table className="w-full min-w-[700px]">
            <thead>
              <tr style={{ background: "rgba(14,165,233,0.08)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <th className="text-left px-4 py-4 text-xs font-semibold text-slate-400 uppercase">#</th>
                {LABELS.map(h => <th key={h} className="text-left px-4 py-4 text-xs font-semibold text-slate-400 uppercase">{h}</th>)}
                <th className="text-left px-4 py-4 text-xs font-semibold text-slate-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? <tr><td colSpan={8} className="text-center py-12 text-slate-500">No books found</td></tr>
              : filtered.map((book, idx) => (
                <tr key={book._id} className="border-b hover:bg-white/5" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <td className="px-4 py-4 text-slate-500 text-sm">{idx + 1}</td>
                  {editId === book._id ? (
                    <>
                      {COLS.map(col => (
                        <td key={col} className="px-2 py-3">
                          <input value={editRow[col]} onChange={e => setEditRow({ ...editRow, [col]: e.target.value })}
                            type={col === "publishYear" || col === "totalCopies" ? "number" : "text"} style={{ ...inputStyle, minWidth: "80px" }} />
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button onClick={saveEdit} className="p-2 rounded-lg hover:bg-emerald-500/20"><Check size={14} color="#34d399" /></button>
                          <button onClick={() => setEditId(null)} className="p-2 rounded-lg hover:bg-red-500/20"><X size={14} color="#f87171" /></button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-4 text-white text-sm font-medium">{book.title}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm">{book.author}</td>
                      <td className="px-4 py-4 text-slate-400 text-sm">{book.category || "—"}</td>
                      <td className="px-4 py-4 text-slate-400 text-sm">{book.publisher || "—"}</td>
                      <td className="px-4 py-4 text-slate-400 text-sm">{book.publishYear || "—"}</td>
                      <td className="px-4 py-4 text-slate-300 text-sm">{book.totalCopies || "—"}</td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <button onClick={() => { setEditId(book._id); setEditRow({ title: book.title, author: book.author, category: book.category || "", publisher: book.publisher || "", publishYear: book.publishYear || "", totalCopies: book.totalCopies || "" }); }}
                            className="p-2 rounded-lg hover:bg-sky-500/20"><Pencil size={14} color="#7dd3fc" /></button>
                          <button onClick={() => handleDelete(book._id)} className="p-2 rounded-lg hover:bg-red-500/20"><Trash2 size={14} color="#f87171" /></button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
