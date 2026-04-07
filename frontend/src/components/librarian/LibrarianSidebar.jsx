import { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard, BookOpen, BookUp, BookDown,
  DollarSign, History, MessageSquare, LogOut,
  ChevronLeft, ChevronRight, Library, Menu, X
} from "lucide-react";

const NAV = [
  { to: "/librarian/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/librarian/books", icon: BookOpen, label: "Manage Books" },
  { to: "/librarian/issue", icon: BookUp, label: "Issue Book" },
  { to: "/librarian/return", icon: BookDown, label: "Return Book" },
  { to: "/librarian/fine", icon: DollarSign, label: "Fine / Payment" },
  { to: "/librarian/history", icon: History, label: "Books History" },
  { to: "/librarian/complaints", icon: MessageSquare, label: "Complaints" },
];

const BG = "linear-gradient(180deg, #0c1a2e 0%, #0f3460 50%, #0c1a2e 100%)";
const BORDER = "rgba(14,165,233,0.2)";
const COLOR = "#0ea5e9";

export default function LibrarianSidebar() {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handle = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handle);
    return () => window.removeEventListener("resize", handle);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const NavItems = ({ onClose }) => (
    <>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${isActive ? "bg-sky-500" : "hover:bg-sky-900/50"}`
            }
            style={({ isActive }) => ({ boxShadow: isActive ? `0 4px 15px ${COLOR}40` : "none" })}>
            {({ isActive }) => (
              <>
                <Icon size={18} color={isActive ? "#fff" : "#7dd3fc"} className="flex-shrink-0" />
                <span className={`text-sm font-medium ${isActive ? "text-white" : "text-sky-200 group-hover:text-white"}`}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 py-4 border-t" style={{ borderColor: BORDER }}>
        <button onClick={() => { logout(); navigate("/"); }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full hover:bg-red-500/20 transition-all group">
          <LogOut size={18} color="#f87171" />
          <span className="text-sm font-medium text-red-400 group-hover:text-red-300">Logout</span>
        </button>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <>
        <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3"
          style={{ background: "#0c1a2e", borderBottom: `1px solid ${BORDER}` }}>
          <div className="flex items-center gap-2">
            <Library size={20} color="#38bdf8" />
            <span className="text-white font-bold text-sm">LibraryMS</span>
            <span className="text-sky-300 text-xs">· Librarian</span>
          </div>
          <button onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg" style={{ background: "rgba(14,165,233,0.2)" }}>
            <Menu size={20} color="#38bdf8" />
          </button>
        </div>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
            <div className="relative flex flex-col w-72 h-full z-10"
              style={{ background: BG, borderRight: `1px solid ${BORDER}` }}>
              <div className="flex items-center justify-between px-4 py-5 border-b" style={{ borderColor: BORDER }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(14,165,233,0.2)" }}>
                    <Library size={18} color="#38bdf8" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">LibraryMS</p>
                    <p className="text-sky-300 text-xs">Librarian</p>
                  </div>
                </div>
                <button onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(14,165,233,0.15)" }}>
                  <X size={16} color="#38bdf8" />
                </button>
              </div>
              <NavItems onClose={() => setMobileOpen(false)} />
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="fixed left-0 top-0 h-screen flex flex-col transition-all duration-300 z-50"
      style={{ width: open ? "240px" : "72px", background: BG, borderRight: `1px solid ${BORDER}`, boxShadow: "4px 0 24px rgba(0,0,0,0.3)" }}>
      <div className="flex items-center justify-between px-4 py-5 border-b" style={{ borderColor: BORDER }}>
        {open && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(14,165,233,0.2)" }}>
              <Library size={18} color="#38bdf8" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">LibraryMS</p>
              <p className="text-sky-300 text-xs">Librarian</p>
            </div>
          </div>
        )}
        <button onClick={() => setOpen(!open)}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-sky-800/50"
          style={{ background: "rgba(14,165,233,0.15)" }}>
          {open ? <ChevronLeft size={14} color="#38bdf8" /> : <ChevronRight size={14} color="#38bdf8" />}
        </button>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${isActive ? "bg-sky-500" : "hover:bg-sky-900/50"}`
            }
            style={({ isActive }) => ({ boxShadow: isActive ? `0 4px 15px ${COLOR}40` : "none" })}>
            {({ isActive }) => (
              <>
                <Icon size={18} color={isActive ? "#fff" : "#7dd3fc"} className="flex-shrink-0" />
                {open && <span className={`text-sm font-medium ${isActive ? "text-white" : "text-sky-200 group-hover:text-white"}`}>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 py-4 border-t" style={{ borderColor: BORDER }}>
        <button onClick={() => { logout(); navigate("/"); }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full hover:bg-red-500/20 transition-all group">
          <LogOut size={18} color="#f87171" />
          {open && <span className="text-sm font-medium text-red-400 group-hover:text-red-300">Logout</span>}
        </button>
      </div>
    </div>
  );
}
