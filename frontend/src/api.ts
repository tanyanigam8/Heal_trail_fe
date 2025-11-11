import axios from "axios";

/**
 * Get API base URL from environment or default to local FastAPI server.
 * In Vite, env vars are accessed through import.meta.env (not process.env).
 */
const API_BASE =
  import.meta.env.VITE_API_URL?.trim() || "http://127.0.0.1:8000";

export const api = axios.create({ baseURL: API_BASE });

/**
 * Set or clear Bearer auth token for all axios requests.
 */
export function setAuth(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}
