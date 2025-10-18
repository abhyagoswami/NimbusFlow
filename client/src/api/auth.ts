import { config } from "@/config";
import type { User } from "@/types/User";

const API_BASE_URL = config.apiBaseUrl;

export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterData = {
  email: string;
  password: string;
  name: string;
  role?: "staff" | "admin";
  phone?: string;
};

export type AuthResponse = {
  token: string;
};

export class AuthApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = "AuthApiError";
    this.status = status;
    this.data = data;
  }
}

const handleAuthResponse = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    let errorData;

    try {
      errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      }
    } catch {
      // If we can't parse JSON, use the status text
    }

    throw new AuthApiError(errorMessage, response.status, errorData);
  }

  return response.json();
};

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });
      return await handleAuthResponse(response);
    } catch (error) {
      if (error instanceof AuthApiError) {
        throw error;
      }
      throw new AuthApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  register: async (userData: RegisterData): Promise<User> => {
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
      return await handleAuthResponse(response);
    } catch (error) {
      if (error instanceof AuthApiError) {
        throw error;
      }
      throw new AuthApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  logout: async (token: string): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      await handleAuthResponse(response);
    } catch (error) {
      if (error instanceof AuthApiError) {
        throw error;
      }
      throw new AuthApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  getCurrentUser: async (token: string): Promise<User> => {
    try {
      const response = await fetch(`${API_BASE_URL}/me`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return await handleAuthResponse(response);
    } catch (error) {
      if (error instanceof AuthApiError) {
        throw error;
      }
      throw new AuthApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  deleteUser: async (token: string, userId: string): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/${userId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      await handleAuthResponse(response);
    } catch (error) {
      if (error instanceof AuthApiError) {
        throw error;
      }
      throw new AuthApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },
};
