import { apiClient } from "./apiClient";
import { Token } from "@/types";
export const authService = {
  async login(email: string, password: string): Promise<Token> {
    const { data } = await apiClient.post<Token>("/auth/login",
      { username: email, email, password });
    return data;
  },
  async register(username: string, email: string, password: string) {
    const { data } = await apiClient.post("/auth/register", { username, email, password });
    return data;
  },
};
