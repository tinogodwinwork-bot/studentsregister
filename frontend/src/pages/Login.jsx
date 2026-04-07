import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { BookOpen, Shield, User, Library } from "lucide-react";

const TABS = [
  { key: "admin", label: "Admin", icon: Shield, color: "#6366f1" },
  { key: "librarian", label: "Librarian", icon: Library, color: "#0ea5e9" },
  { key: "user", label: "User", icon: User, color: "#10b981" },
];

export default function Login() {
  const [activeTab, setActiveTab] = useState("admin");
  const [formData, setFormData] = useState({ email: "", password: "", userId: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showRegister, setShowRegister] = useState(false);
  const [regData, setRegData] = useState({ name: "", email: "", phone: "" });
  const [regSuccess, setRegSuccess] = useState(false);

  const currentTab = TABS.find((t) => t.key === activeTab);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      if (activeTab === "admin") {
        const res = await axios.post("http://localhost:5001/api/admin/login", {
          email: formData.email,
          password: formData.password,
        });
        if (res.data.success) {
          login("admin", { email: formData.email, name: "Administrator" });
          navigate("/admin/dashboard");
        } else {
          setError("Invalid admin credentials");
        }
      } else if (activeTab === "librarian") {
        const res = await axios.post("http://localhost:5001/api/librarian/login", {
          userId: formData.userId,
          password: formData.password,
        });
        if (res.data.success) {
          login("librarian", res.data.librarian);
          navigate("/librarian/dashboard");
        } else {
          setError("Invalid librarian credentials");
        }
      } else {
        const res = await axios.post("http://localhost:5001/api/user/login", {
          userId: formData.userId,
          password: formData.password,
        });
        if (res.data.success) {
          login("user", res.data.user);
          navigate("/user/profile");
        } else {
          setError("Invalid user credentials");
        }
      }
    } catch {
      setError("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!regData.name || !regData.email) { setError("Please fill all fields"); return; }
    try {
      await axios.post("http://localhost:5001/api/user/register-request", regData);
      setRegSuccess(true);
    } catch {
      setError("Registration failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)" }}>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute rounded-full"
            style={{
              width: `${200 + i * 100}px`, height: `${200 + i * 100}px`,
              background: `radial-gradient(circle, ${currentTab.color}08, transparent 70%)`,
              top: `${i * 20}%`, left: `${i * 18}%`,
            }} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ background: `${currentTab.color}1a`, border: `1px solid ${currentTab.color}33` }}>
            <BookOpen size={32} style={{ color: currentTab.color }} />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">LibraryMS</h1>
          <p className="text-slate-400 mt-1 text-sm">Library Management System</p>
        </div>

        <div className="rounded-2xl p-6 shadow-2xl"
          style={{ background: "rgba(30,41,59,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.07)" }}>

          {/* Tabs */}
          <div className="flex rounded-xl p-1 mb-6" style={{ background: "rgba(15,23,42,0.6)" }}>
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button key={tab.key}
                  onClick={() => { setActiveTab(tab.key); setError(""); setShowRegister(false); setRegSuccess(false); setFormData({ email: "", password: "", userId: "" }); }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-lg text-sm font-medium transition-all duration-200"
                  style={{
                    background: isActive ? tab.color : "transparent",
                    color: isActive ? "#fff" : "#64748b",
                    boxShadow: isActive ? `0 4px 15px ${tab.color}40` : "none",
                  }}>
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* User Register Form */}
          {activeTab === "user" && showRegister ? (
            <div className="space-y-4">
              {regSuccess ? (
                <div className="text-center py-6">
                  <div className="text-5xl mb-3">✅</div>
                  <h3 className="text-white font-semibold text-lg">Request Sent!</h3>
                  <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                    Registration request sent to librarian.<br />You'll get your login ID & password once approved.
                  </p>
                  <button onClick={() => { setShowRegister(false); setRegSuccess(false); setRegData({ name: "", email: "", phone: "" }); }}
                    className="mt-4 text-sm font-medium" style={{ color: currentTab.color }}>
                    ← Back to Login
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-white font-semibold text-base">New User Registration</h3>
                  {[{ field: "name", label: "Full Name", placeholder: "Enter your name" },
                    { field: "email", label: "Email", placeholder: "Enter email" },
                    { field: "phone", label: "Phone Number", placeholder: "Enter phone" }].map(({ field, label, placeholder }) => (
                    <div key={field}>
                      <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1.5">{label}</label>
                      <input type={field === "email" ? "email" : "text"} value={regData[field]}
                        onChange={(e) => setRegData({ ...regData, [field]: e.target.value })}
                        placeholder={placeholder}
                        className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none"
                        style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)" }} />
                    </div>
                  ))}
                  {error && <p className="text-red-400 text-xs">{error}</p>}
                  <button onClick={handleRegister}
                    className="w-full py-3 rounded-xl font-semibold text-white text-sm"
                    style={{ background: `linear-gradient(135deg, ${currentTab.color}, ${currentTab.color}bb)`, boxShadow: `0 8px 25px ${currentTab.color}33` }}>
                    Submit Registration Request
                  </button>
                  <button onClick={() => setShowRegister(false)} className="w-full text-center text-sm text-slate-500 hover:text-slate-300 transition-colors">
                    ← Back to Login
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {activeTab === "admin" ? (
                <div>
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1.5">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange}
                    placeholder="admin@library.com"
                    className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none transition-all"
                    style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}
                    onFocus={(e) => (e.target.style.borderColor = currentTab.color + "66")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")} />
                </div>
              ) : (
                <div>
                  <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1.5">
                    {activeTab === "librarian" ? "Librarian ID" : "User ID"}
                  </label>
                  <input type="text" name="userId" value={formData.userId} onChange={handleChange}
                    placeholder={activeTab === "librarian" ? "LIB-XXXX" : "USR-XXXX"}
                    className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none transition-all"
                    style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}
                    onFocus={(e) => (e.target.style.borderColor = currentTab.color + "66")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")} />
                </div>
              )}

              <div>
                <label className="text-xs font-medium text-slate-400 uppercase tracking-wider block mb-1.5">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange}
                  placeholder="Enter password" onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none transition-all"
                  style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}
                  onFocus={(e) => (e.target.style.borderColor = currentTab.color + "66")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")} />
              </div>

              {error && (
                <div className="px-4 py-3 rounded-xl text-sm text-red-300"
                  style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                  {error}
                </div>
              )}

              <button onClick={handleLogin} disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-white text-sm transition-all duration-200"
                style={{
                  background: loading ? "#334155" : `linear-gradient(135deg, ${currentTab.color}, ${currentTab.color}bb)`,
                  boxShadow: loading ? "none" : `0 8px 25px ${currentTab.color}33`,
                }}>
                {loading ? "Logging in..." : `Login as ${currentTab.label}`}
              </button>

              {activeTab === "user" && (
                <button onClick={() => setShowRegister(true)}
                  className="w-full text-center text-sm text-slate-500 hover:text-slate-300 transition-colors pt-1">
                  New user? <span style={{ color: currentTab.color }}>Register here →</span>
                </button>
              )}
            </div>
          )}
        </div>
        <p className="text-center text-slate-600 text-xs mt-6">© 2025 LibraryMS · All rights reserved</p>
      </div>
    </div>
  );
}
