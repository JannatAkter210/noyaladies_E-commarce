import { api } from "@/api/axios";

const data = (res) => res.data.data;

export const authService = {
  register: (body) => api.post("/auth/register", body).then(data),
  login: (body) => api.post("/auth/login", body).then(data),
  me: () => api.get("/auth/me").then(data),
  logout: () => api.post("/auth/logout"),
};
