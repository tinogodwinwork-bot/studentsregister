import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { Plus, Trash2, Shield, Check, X, Eye, EyeOff } from "lucide-react";

const inputStyle = {
  background: "rgba(15,23,42,0.8)",
  border: "1px solid rgba(255,255,255,0.08)",
};

export default function AdminManagement() {
  const [admins, setAdmins] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchAdmins = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/admin/all");
      setAdmins(res.data);
    } catch { }
  };

  useEffect(() => { fetchAdmins(); }, []);

  const handleCreate = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required"); return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters"); return;
    }
    setLoading(true); setError("");
    try {
      const res = await axios.post("http://localhost:5001/api/admin/create", form);
      if (res.data.success) {
        setSuccess(`Admin "${form.name}" created successfully!`);
        setForm({ name: "", email: "", password: "" });
        setShowForm(false);
        fetchAdmins();
        setTimeout(() => setSuccess(""), 4000);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create admin");
    } finally { setLoading(false); }
  };

  const handleDelete = async (id, name, isSuper) => {
    if (isSuper) { alert("Cannot delete the super admin!"); return; }
    if (!confirm(`Delete admin "${name}"?`)) return;
    try {
      await axios.delete(`http://localhost:5001/api/admin/${id}`);
      fetchAdmins();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <AdminSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white">Admin Management</h1>
            <p className="text-slate-400 text-sm mt-0.5">Add and manage admin accounts</p>
          </div>
          <button onClick={() => { setShowForm(!showForm); setError(""); setForm({ name: "", email: "", password: "" }); }}
            className="flex items-center gap-2 px-3 md:px-4 py-2.5 rounded-xl font-medium text-sm text-white"
            style={{ background: "linear-gradient(135deg,#6366f1,#4f46e5)", boxShadow: "0 4px 15px rgba(99,102,241,0.4)" }}>
            <Plus size={16} /> <span className="hidden sm:inline">Add Admin</span>
          </button>
        </div>

        {/* Success Banner */}
        {success && (
          <div className="mb-5 px-4 py-3 rounded-xl text-sm text-emerald-300 flex items-center gap-2"
            style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}>
            <Check size={16} color="#34d399" /> {success}
          </div>
        )}

        {/* Add Admin Form */}
        {showForm && (
          <div className="mb-6 p-5 rounded-2xl" style={{ background: "rgba(30,41,59,0.9)", border: "1px solid rgba(99,102,241,0.25)" }}>
            <div className="flex items-center gap-3 mb-4">
              <Shield size={18} color="#a5b4fc" />
              <h3 className="text-white font-semibold">Create New Admin</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">Full Name</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter admin name"
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none" style={inputStyle} />
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">Email</label>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="admin@library.com"
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none" style={inputStyle} />
              </div>
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    placeholder="Min. 6 characters"
                    className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none pr-10" style={inputStyle} />
                  <button onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2">
                    {showPass ? <EyeOff size={15} color="#64748b" /> : <Eye size={15} color="#64748b" />}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="mb-3 px-4 py-2.5 rounded-xl text-sm text-red-300"
                style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={handleCreate} disabled={loading}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white"
                style={{ background: loading ? "#334155" : "linear-gradient(135deg,#6366f1,#4f46e5)" }}>
                <Check size={14} /> {loading ? "Creating..." : "Create Admin"}
              </button>
              <button onClick={() => { setShowForm(false); setError(""); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-slate-400"
                style={{ background: "rgba(15,23,42,0.6)" }}>
                <X size={14} /> Cancel
              </button>
            </div>
          </div>
        )}

        {/* Info box */}
        <div className="mb-5 px-4 py-3 rounded-xl text-xs text-slate-400 flex items-start gap-2"
          style={{ background: "rgba(99,102,241,0.06)", border: "1px solid rgba(99,102,241,0.15)" }}>
          <Shield size={14} color="#6366f1" className="flex-shrink-0 mt-0.5" />
          <span>The <span className="text-indigo-300 font-mono">Super Admin</span> (admin@library.com) cannot be deleted. All other admins can be removed.</span>
        </div>

        {/* MOBILE: Cards */}
        <div className="md:hidden space-y-3">
          {admins.length === 0 ? (
            <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>
              No admins found
            </div>
          ) : admins.map((admin) => (
            <div key={admin._id} className="p-4 rounded-2xl"
              style={{ background: "rgba(30,41,59,0.8)", border: `1px solid ${admin.isSuper ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.06)"}` }}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-white font-semibold text-sm">{admin.name}</p>
                    {admin.isSuper && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: "rgba(99,102,241,0.2)", color: "#a5b4fc" }}>Super Admin</span>
                    )}
                  </div>
                  <p className="text-slate-400 text-xs">{admin.email}</p>
                  <p className="text-slate-600 text-xs mt-1">Added {new Date(admin.createdAt).toLocaleDateString()}</p>
                </div>
                {!admin.isSuper && (
                  <button onClick={() => handleDelete(admin._id, admin.name, admin.isSuper)}
                    className="p-2 rounded-lg flex-shrink-0" style={{ background: "rgba(239,68,68,0.15)" }}>
                    <Trash2 size={14} color="#f87171" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP: Table */}
        <div className="hidden md:block rounded-2xl overflow-hidden"
          style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "rgba(99,102,241,0.08)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Name", "Email", "Role", "Created On", "Action"].map((h) => (
                  <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {admins.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-500">No admins found</td></tr>
              ) : admins.map((admin) => (
                <tr key={admin._id} className="border-b hover:bg-white/5 transition-colors"
                  style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                  <td className="px-6 py-4 text-white text-sm font-medium">{admin.name}</td>
                  <td className="px-6 py-4 text-slate-300 text-sm">{admin.email}</td>
                  <td className="px-6 py-4">
                    {admin.isSuper ? (
                      <span className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ background: "rgba(99,102,241,0.2)", color: "#a5b4fc" }}>⭐ Super Admin</span>
                    ) : (
                      <span className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ background: "rgba(14,165,233,0.15)", color: "#38bdf8" }}>Admin</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-xs">{new Date(admin.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    {admin.isSuper ? (
                      <span className="text-xs text-slate-600">Protected</span>
                    ) : (
                      <button onClick={() => handleDelete(admin._id, admin.name, admin.isSuper)}
                        className="p-2 rounded-lg hover:bg-red-500/20 transition-colors">
                        <Trash2 size={15} color="#f87171" />
                      </button>
                    )}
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
