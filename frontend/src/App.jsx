import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBooks from "./pages/admin/AdminBooks";
import LibrarianManagement from "./pages/admin/LibrarianManagement";
import Registrations from "./pages/admin/Registrations";
import AdminComplaints from "./pages/admin/AdminComplaints";
import AdminManagement from "./pages/admin/AdminManagement";

import LibrarianDashboard from "./pages/librarian/LibrarianDashboard";
import ManageBooks from "./pages/librarian/ManageBooks";
import { IssueBook, ReturnBook, FinePayment, BooksHistory, LibrarianComplaints } from "./pages/librarian/LibrarianPages";

import { UserProfile, UserBooks, UserHistory, RaiseComplaint } from "./pages/user/UserPages";

function ProtectedRoute({ children, allowedRole }) {
  const { role } = useAuth();
  if (!role) return <Navigate to="/" replace />;
  if (allowedRole && role !== allowedRole) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/admin/dashboard" element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/books" element={<ProtectedRoute allowedRole="admin"><AdminBooks /></ProtectedRoute>} />
      <Route path="/admin/librarians" element={<ProtectedRoute allowedRole="admin"><LibrarianManagement /></ProtectedRoute>} />
      <Route path="/admin/registrations" element={<ProtectedRoute allowedRole="admin"><Registrations /></ProtectedRoute>} />
      <Route path="/admin/complaints" element={<ProtectedRoute allowedRole="admin"><AdminComplaints /></ProtectedRoute>} />
      <Route path="/admin/admins" element={<ProtectedRoute allowedRole="admin"><AdminManagement /></ProtectedRoute>} />

      <Route path="/librarian/dashboard" element={<ProtectedRoute allowedRole="librarian"><LibrarianDashboard /></ProtectedRoute>} />
      <Route path="/librarian/books" element={<ProtectedRoute allowedRole="librarian"><ManageBooks /></ProtectedRoute>} />
      <Route path="/librarian/issue" element={<ProtectedRoute allowedRole="librarian"><IssueBook /></ProtectedRoute>} />
      <Route path="/librarian/return" element={<ProtectedRoute allowedRole="librarian"><ReturnBook /></ProtectedRoute>} />
      <Route path="/librarian/fine" element={<ProtectedRoute allowedRole="librarian"><FinePayment /></ProtectedRoute>} />
      <Route path="/librarian/history" element={<ProtectedRoute allowedRole="librarian"><BooksHistory /></ProtectedRoute>} />
      <Route path="/librarian/complaints" element={<ProtectedRoute allowedRole="librarian"><LibrarianComplaints /></ProtectedRoute>} />

      <Route path="/user/profile" element={<ProtectedRoute allowedRole="user"><UserProfile /></ProtectedRoute>} />
      <Route path="/user/books" element={<ProtectedRoute allowedRole="user"><UserBooks /></ProtectedRoute>} />
      <Route path="/user/history" element={<ProtectedRoute allowedRole="user"><UserHistory /></ProtectedRoute>} />
      <Route path="/user/complaint" element={<ProtectedRoute allowedRole="user"><RaiseComplaint /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
