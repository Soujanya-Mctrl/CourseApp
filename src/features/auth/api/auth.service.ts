import { api } from "@lib/api";
import { LoginCredentials, AuthResponse, User } from "../types";

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/login", credentials);
    return data;
  },

  signup: async (userData: Partial<User>): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>("/auth/signup", userData);
    return data;
  },

  getCurrentUser: async (): Promise<User> => {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },
};
