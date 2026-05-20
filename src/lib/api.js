import axios from "axios";
const BACKEND ="http://localhost:8000";
export const API = `/api`;

export const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

// Attach Bearer token from localStorage as fallback for cookies (cross-site)
api.interceptors.request.use((cfg) => {
  const t = typeof window !== "undefined" ? window.localStorage.getItem("ps_admin_token") : null;
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export function setAdminToken(t) {
  if (t) window.localStorage.setItem("ps_admin_token", t);
  else window.localStorage.removeItem("ps_admin_token");
}
