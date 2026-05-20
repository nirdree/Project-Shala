"use client";
import { createContext, useContext, useEffect, useState, createElement } from "react";
import { api, setAdminToken } from "@/lib/api";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null); // null=checking, false=unauth, obj=auth
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/admin/auth/me");
        setAdmin(data.admin);
      } catch (e) {
        setAdmin(false);
      }
    })();
  }, []);

  const login = async (email, password) => {
    setError("");
    try {
      const { data } = await api.post("/admin/auth/login", { email, password });
      if (data?.token) setAdminToken(data.token);
      setAdmin(data.admin);
      return true;
    } catch (e) {
      setError(e?.response?.data?.detail || "Invalid credentials");
      return false;
    }
  };

  const logout = async () => {
    try { await api.post("/admin/auth/logout"); } catch (e) { /* ignore */ }
    setAdminToken(null);
    setAdmin(false);
  };

  return createElement(AuthCtx.Provider, { value: { admin, error, login, logout } }, children);
}

export const useAuth = () => useContext(AuthCtx);
