import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { CheckCircle, XCircle, Clock } from "lucide-react";

const StatusBadge = ({ status }) => {
  const s = { pending: { bg: "rgba(234,179,8,0.15)", color: "#fbbf24", label: "Pending" },
    approved: { bg: "rgba(16,185,129,0.15)", color: "#34d399", label: "Approved" },
    rejected: { bg: "rgba(239,68,68,0.15)", color: "#f87171", label: "Rejected" } }[status] || {};
  return <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: s.bg, color: s.color }}>{s.label}</span>;
};

export default function Registrations() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try { const res = await axios.get("http://localhost:5001/api/user/pending-requests"); setRequests(res.data); } catch { } finally { setLoading(false); }
  };
  useEffect(() => { fetchRequests(); }, []);

  const handleApprove = async (id) => {
    try {
      const res = await axios.post(`http://localhost:5001/api/user/approve/${id}`);
      alert(`Approved!\nID: ${res.data.userId}\nPassword: ${res.data.password}`);
      fetchRequests();
    } catch { alert("Approval failed"); }
  };

  const handleReject = async (id) => {
    if (!confirm("Reject this request?")) return;
    try { await axios.post(`http://localhost:5001/api/user/reject/${id}`); fetchRequests(); } catch { alert("Rejection failed"); }
  };

  const pending = requests.filter((r) => r.status === "pending");
  const approved = requests.filter((r) => r.status === "approved");
  const rejected = requests.filter((r) => r.status === "rejected");

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <AdminSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-5">
          <h1 className="text-xl md:text-2xl font-bold text-white">Registration Requests</h1>
          <p className="text-slate-400 text-sm mt-0.5">Review and approve new user registrations</p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[{ label: "Pending", count: pending.length, color: "#fbbf24", icon: Clock },
            { label: "Approved", count: approved.length, color: "#34d399", icon: CheckCircle },
            { label: "Rejected", count: rejected.length, color: "#f87171", icon: XCircle }
          ].map(({ label, count, color, icon: Icon }) => (
            <div key={label} className="p-3 md:p-5 rounded-2xl flex flex-col md:flex-row items-center md:gap-4 text-center md:text-left"
              style={{ background: `${color}0d`, border: `1px solid ${color}22` }}>
              <Icon size={20} style={{ color }} className="mb-1 md:mb-0" />
              <div>
                <p className="text-lg md:text-2xl font-bold" style={{ color }}>{count}</p>
                <p className="text-slate-400 text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Cards — works on both mobile and desktop */}
        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-12 text-slate-500">Loading...</div>
          ) : requests.length === 0 ? (
            <div className="text-center py-12 text-slate-500 rounded-2xl" style={{ background: "rgba(30,41,59,0.6)" }}>No registration requests</div>
          ) : requests.map((r) => (
            <div key={r._id} className="p-4 rounded-2xl" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="text-white font-semibold text-sm">{r.name}</p>
                    <StatusBadge status={r.status} />
                  </div>
                  <p className="text-slate-400 text-xs">{r.email}</p>
                  {r.phone && <p className="text-slate-500 text-xs">{r.phone}</p>}
                  <p className="text-slate-600 text-xs mt-1">{new Date(r.createdAt).toLocaleDateString()}</p>
                  {r.status === "approved" && r.userId && (
                    <p className="text-indigo-300 font-mono text-xs mt-1">ID: {r.userId}</p>
                  )}
                </div>
                {r.status === "pending" && (
                  <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                    <button onClick={() => handleApprove(r._id)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-white"
                      style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)" }}>
                      <CheckCircle size={12} color="#34d399" /> Approve
                    </button>
                    <button onClick={() => handleReject(r._id)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-white"
                      style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.25)" }}>
                      <XCircle size={12} color="#f87171" /> Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
