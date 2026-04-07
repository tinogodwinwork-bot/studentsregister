import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { MessageSquareWarning, CheckCheck } from "lucide-react";

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try { const res = await axios.get("http://localhost:5001/api/complaint/all"); setComplaints(res.data); } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchComplaints(); }, []);

  const handleResolve = async (id) => {
    try { await axios.patch(`http://localhost:5001/api/complaint/resolve/${id}`); fetchComplaints(); } catch { alert("Failed"); }
  };

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <AdminSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Complaints</h1>
          <p className="text-slate-400 text-sm mt-0.5">User complaints sent directly to admin</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5">
          {[{ label: "Total", count: complaints.length, color: "#6366f1" },
            { label: "Pending", count: complaints.filter((c) => c.status !== "resolved").length, color: "#f59e0b" }
          ].map(({ label, count, color }) => (
            <div key={label} className="p-4 rounded-2xl text-center" style={{ background: `${color}0d`, border: `1px solid ${color}22` }}>
              <p className="text-2xl font-bold" style={{ color }}>{count}</p>
              <p className="text-slate-400 text-xs mt-1">{label} Complaints</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-12 text-slate-500">Loading...</div>
          ) : complaints.length === 0 ? (
            <div className="text-center py-16 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>
              <MessageSquareWarning size={40} color="#334155" className="mx-auto mb-3" />
              <p className="text-slate-500">No complaints yet</p>
            </div>
          ) : complaints.map((c) => (
            <div key={c._id} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center flex-wrap gap-2 mb-1">
                    <span className="text-white font-semibold text-sm">{c.userName || "User"}</span>
                    <span className="text-slate-500 text-xs">{new Date(c.createdAt).toLocaleDateString()}</span>
                    {c.status === "resolved"
                      ? <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(16,185,129,0.15)", color: "#34d399" }}>Resolved</span>
                      : <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>Open</span>}
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{c.message}</p>
                </div>
                {c.status !== "resolved" && (
                  <button onClick={() => handleResolve(c._id)}
                    className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white"
                    style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)" }}>
                    <CheckCheck size={12} color="#34d399" /> Resolve
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
