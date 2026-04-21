import api from "../api/client";
import { setToken } from "../utils/token";

export const login = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  setToken(data.access_token);
  return data;
};

export const me = async () => {
  const { data } = await api.get("/auth/me");
  return data;
};