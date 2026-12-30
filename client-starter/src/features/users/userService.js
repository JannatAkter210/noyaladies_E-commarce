import { api } from "@/api/axios";

export const userService = {
  getAll: () => api.get("/users").then((res) => res.data.data),
};
