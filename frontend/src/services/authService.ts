import api from "./api";
import type { LoginCredentials, AuthResponse } from "@/types/auth";

export const authService = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<AuthResponse>("/auth/login", credentials);
    return response.data;
  },

  logout: async () => {
    await api.post("/auth/logout");
  },

  refreshToken: async (refreshToken: string) => {
    const response = await api.post<{ accessToken: string }>("/auth/refresh", {
      refreshToken,
    });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get("/auth/profile");
    return response.data;
  },

  forgotPassword: async (email: string) => {
    await api.post("/auth/forgot-password", { email });
  },

  resetPassword: async (token: string, password: string) => {
    await api.post("/auth/reset-password", { token, password });
  },
};