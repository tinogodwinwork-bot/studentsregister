import { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { BookOpen, Users, Library, TrendingUp } from "lucide-react";
import CountUp from "react-countup";

const StatCard = ({ icon: Icon, label, value, color, bg }) => (
  <div className="rounded-2xl p-5 flex items-center gap-4 shadow-lg transition-transform hover:-translate-y-1 duration-200"
    style={{ background: bg, border: `1px solid ${color}22` }}>
    <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
      style={{ background: `${color}20` }}>
      <Icon size={24} style={{ color }} />
    </div>
    <div>
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-3xl font-bold text-white mt-0.5">
        <CountUp end={value} duration={1.5} />
      </p>
    </div>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalBooks: 0, totalLibrarians: 0, totalUsers: 0 });
  const [recentRegistrations, setRecentRegistrations] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [booksRes, libRes, usersRes, regRes] = await Promise.all([
          axios.get("http://localhost:5001/api/books/stats"),
          axios.get("http://localhost:5001/api/librarian/all"),
          axios.get("http://localhost:5001/api/user/all"),
          axios.get("http://localhost:5001/api/user/only-pending"),
        ]);
        setStats({
          totalBooks: booksRes.data.totalBooks || 0,
          totalLibrarians: libRes.data.length || 0,
          totalUsers: usersRes.data.length || 0,
        });
        setRecentRegistrations(regRes.data.slice(0, 5));
      } catch (err) { console.log(err); }
    };
    load();
  }, []);

  const CARDS = [
    { icon: BookOpen, label: "Total Books", value: stats.totalBooks, color: "#6366f1", bg: "rgba(99,102,241,0.08)" },
    { icon: Library, label: "Total Librarians", value: stats.totalLibrarians, color: "#0ea5e9", bg: "rgba(14,165,233,0.08)" },
    { icon: Users, label: "Total Users", value: stats.totalUsers, color: "#10b981", bg: "rgba(16,185,129,0.08)" },
  ];

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <AdminSidebar />
      {/* Main — pt-16 on mobile for topbar, md:ml-60 for desktop sidebar */}
      <main className="flex-1 pt-16 md:pt-0 md:ml-60">
        <div className="p-4 md:p-8">
          <div className="mb-6">
            <h1 className="text-xl md:text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 text-sm mt-1">Welcome back, Administrator</p>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {CARDS.map((card) => <StatCard key={card.label} {...card} />)}
          </div>

          {/* Overview */}
          <div className="rounded-2xl p-5 mb-5" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp size={20} color="#6366f1" />
              <h2 className="text-white font-semibold">System Overview</h2>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Books Available", value: stats.totalBooks, color: "#6366f1" },
                { label: "Active Librarians", value: stats.totalLibrarians, color: "#0ea5e9" },
                { label: "Registered Users", value: stats.totalUsers, color: "#10b981" },
              ].map(({ label, value, color }) => (
                <div key={label} className="p-3 rounded-xl" style={{ background: "rgba(15,23,42,0.6)" }}>
                  <p className="text-xl md:text-2xl font-bold" style={{ color }}>{value}</p>
                  <p className="text-slate-400 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Registrations */}
          <div className="rounded-2xl p-5" style={{ background: "rgba(30,41,59,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h2 className="text-white font-semibold mb-4">Recent Registration Requests</h2>
            {recentRegistrations.length === 0 ? (
              <p className="text-slate-500 text-sm text-center py-6">No pending registrations</p>
            ) : (
              <div className="space-y-3">
                {recentRegistrations.map((r, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(15,23,42,0.5)" }}>
                    <div>
                      <p className="text-white text-sm font-medium">{r.name}</p>
                      <p className="text-slate-400 text-xs">{r.email}</p>
                    </div>
                    <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "rgba(234,179,8,0.15)", color: "#fbbf24" }}>Pending</span>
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
