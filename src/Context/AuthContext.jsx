import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const USERS_KEY = "fo_users_v1";
const AUTH_KEY = "fo_auth_v1";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(AUTH_KEY);
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const register = ({ name, email, password }) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (users.find((u) => u.email === email))
      return { ok: false, message: "Email exists" };
    const newUser = { id: Date.now(), name, email, password, role: "user" };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    setUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    });
    localStorage.setItem(
      AUTH_KEY,
      JSON.stringify({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      })
    );
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    // built-in admin
    if (email === "admin@food.com" && password === "admin") {
      const admin = { id: 0, name: "Admin", email, role: "admin" };
      setUser(admin);
      localStorage.setItem(AUTH_KEY, JSON.stringify(admin));
      return { ok: true };
    }
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) return { ok: false, message: "Invalid credentials" };
    const safe = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
    };
    setUser(safe);
    localStorage.setItem(AUTH_KEY, JSON.stringify(safe));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
