import { useEffect, useState } from "react";
import axios from "axios";
import LibrarianSidebar from "../../components/librarian/LibrarianSidebar";
import { BookOpen, BookUp, Users } from "lucide-react";
import CountUp from "react-countup";

export default function LibrarianDashboard() {
  const [stats, setStats] = useState({ totalBooks: 0, issuedBooks: 0, totalUsers: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const [booksRes, usersRes] = await Promise.all([
          axios.get("http://localhost:5001/api/books/stats"),
          axios.get("http://localhost:5001/api/user/all"),
        ]);
        setStats({ totalBooks: booksRes.data.totalBooks || 0, issuedBooks: booksRes.data.issuedBooks || 0, totalUsers: usersRes.data.length || 0 });
      } catch { }
    };
    load();
  }, []);

  const CARDS = [
    { icon: BookOpen, label: "Total Books", value: stats.totalBooks, color: "#0ea5e9", bg: "rgba(14,165,233,0.08)" },
    { icon: BookUp, label: "Issued Books", value: stats.issuedBooks, color: "#f59e0b", bg: "rgba(245,158,11,0.08)" },
    { icon: Users, label: "Total Users", value: stats.totalUsers, color: "#10b981", bg: "rgba(16,185,129,0.08)" },
  ];

  return (
    <div className="flex min-h-screen" style={{ background: "#0f172a" }}>
      <LibrarianSidebar />
      <main className="flex-1 pt-16 md:pt-0 md:ml-60 p-4 md:p-8">
        <div className="mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-white">Librarian Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">Library overview at a glance</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CARDS.map(({ icon: Icon, label, value, color, bg }) => (
            <div key={label} className="rounded-2xl p-5 flex items-center gap-4 shadow-lg hover:-translate-y-1 transition-transform duration-200"
              style={{ background: bg, border: `1px solid ${color}22` }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}20` }}>
                <Icon size={24} style={{ color }} />
              </div>
              <div>
                <p className="text-slate-400 text-sm">{label}</p>
                <p className="text-3xl font-bold text-white mt-0.5"><CountUp end={value} duration={1.5} /></p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
