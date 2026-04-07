import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [role, setRole] = useState(localStorage.getItem("role") || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("userData") || "null"));

  const login = (roleType, userData) => {
    setRole(roleType);
    setUser(userData);
    localStorage.setItem("role", roleType);
    localStorage.setItem("userData", JSON.stringify(userData));
  };

  const logout = () => {
    setRole(null);
    setUser(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ role, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
