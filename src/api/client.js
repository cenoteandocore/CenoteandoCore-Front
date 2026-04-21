import axios from "axios";
import { API_URL } from "../config/env";
import { getToken, clearToken } from "../utils/token";

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

// agrega JWT
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// maneja expiración (401)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      clearToken();
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;