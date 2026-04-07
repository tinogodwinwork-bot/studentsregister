import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { Plus, Trash2, Copy, Check } from "lucide-react";

const inputStyle = { background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)" };

export default function LibrarianManagement() {
  const [librarians, setLibrarians] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [showForm, setShowForm] = useState(false);
  const [newCred, setNewCred] = useState(null);
  const [copied, setCopied] = useState("");

  const fetchLibrarians = async () => {
    try { const res = await axios.get("http://localhost:5001/api/librarian/all"); setLibrarians(res.data); } catch { }
  };
  useEffect(() => { fetchLibrarians(); }, []);

  const handleCreate = async () => {
    if (!form.name || !form.email) { alert("Fill all fields"); return; }
    try {
      const res = await axios.post("http://localhost:5001/api/librarian/create", form);
      setNewCred(res.data); setForm({ name: "", email: "", phone: "" }); setShowForm(false); fetchLibrarians();
    } catch { alert("Failed to create librarian"); }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this librarian?")) return;
    try { await axios.delete(`http://localhost:5001/api/librarian/${id}`); fetchLibrarians(); } catch { alert("Delete failed"); }
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key); setTimeout(() => setCopied(""), 2000);
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <AdminSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">Librarian Management</h1>
            <p className="text-slate-400 text-sm mt-0.5">Create and manage librarian accounts</p>
          </div>
          <button onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-3 md:px-4 py-2.5 rounded-xl font-medium text-sm text-white"
            style={{ background: "linear-gradient(135deg,#6366f1,#4f46e5)", boxShadow: "0 4px 15px rgba(99,102,241,0.4)" }}>
            <Plus size={16} /> <span className="hidden sm:inline">Add Librarian</span>
          </button>
        </div>

        {/* Credentials Banner */}
        {newCred && (
          <div className="mb-5 p-4 rounded-2xl" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}>
            <p className="text-emerald-400 font-semibold mb-3">✅ Librarian Created! Share these credentials:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[{ label: "Librarian ID", value: newCred.userId, key: "uid" },
                { label: "Password", value: newCred.password, key: "pass" }].map(({ label, value, key }) => (
                <div key={key} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(15,23,42,0.6)" }}>
                  <div>
                    <p className="text-slate-400 text-xs">{label}</p>
                    <p className="text-white font-mono font-bold text-sm">{value}</p>
                  </div>
                  <button onClick={() => copyToClipboard(value, key)} className="p-2 rounded-lg" style={{ background: "rgba(99,102,241,0.2)" }}>
                    {copied === key ? <Check size={14} color="#10b981" /> : <Copy size={14} color="#a5b4fc" />}
                  </button>
                </div>
              ))}
            </div>
            <button onClick={() => setNewCred(null)} className="mt-3 text-xs text-slate-500 hover:text-slate-300">Dismiss</button>
          </div>
        )}

        {/* Form */}
        {showForm && (
          <div className="mb-5 p-4 md:p-6 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(99,102,241,0.2)" }}>
            <h3 className="text-white font-semibold mb-4">Create New Librarian</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              {[{ key: "name", label: "Full Name", placeholder: "Enter name" },
                { key: "email", label: "Email", placeholder: "Enter email" },
                { key: "phone", label: "Phone", placeholder: "Enter phone" }].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">{label}</label>
                  <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder} type={key === "email" ? "email" : "text"}
                    className="w-full px-3 py-2.5 rounded-xl text-white text-sm outline-none" style={inputStyle} />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={handleCreate}
                className="px-5 py-2.5 rounded-xl font-medium text-sm text-white"
                style={{ background: "linear-gradient(135deg,#6366f1,#4f46e5)" }}>Create Librarian</button>
              <button onClick={() => setShowForm(false)}
                className="px-5 py-2.5 rounded-xl font-medium text-sm text-slate-400"
                style={{ background: "rgba(15,23,42,0.6)" }}>Cancel</button>
            </div>
          </div>
        )}

        {/* MOBILE: Cards */}
        <div className="md:hidden space-y-3">
          {librarians.length === 0 ? (
            <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No librarians added yet</div>
          ) : librarians.map((lib) => (
            <div key={lib._id} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-white font-semibold text-sm">{lib.name}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{lib.email}</p>
                  {lib.phone && <p className="text-slate-500 text-xs">{lib.phone}</p>}
                  <p className="text-indigo-300 font-mono text-xs mt-1">{lib.userId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}>Active</span>
                  <button onClick={() => handleDelete(lib._id)} className="p-2 rounded-lg" style={{ background: "rgba(239,68,68,0.15)" }}>
                    <Trash2 size={13} color="#f87171" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP: Table */}
        <div className="hidden md:block rounded-2xl overflow-hidden" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "rgba(99,102,241,0.1)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Name", "Email", "Phone", "Librarian ID", "Status", "Action"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {librarians.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-slate-500">No librarians added yet</td></tr>
              ) : librarians.map((lib) => (
                <tr key={lib._id} className="border-b hover:bg-white/5 transition-colors" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <td className="px-6 py-4 text-white text-sm font-medium">{lib.name}</td>
                  <td className="px-6 py-4 text-slate-300 text-sm">{lib.email}</td>
                  <td className="px-6 py-4 text-slate-300 text-sm">{lib.phone || "—"}</td>
                  <td className="px-6 py-4 font-mono text-indigo-300 text-sm">{lib.userId}</td>
                  <td className="px-6 py-4"><span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}>Active</span></td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleDelete(lib._id)} className="p-2 rounded-lg hover:bg-red-500/20"><Trash2 size={15} color="#f87171" /></button>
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
