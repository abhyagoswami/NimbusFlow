import { shouldUseStaticData } from "@/config";
import { authApi, type LoginCredentials, type RegisterData } from "@/api/auth";
import type { User } from "@/types/User";

import staticUsersData from "@/data/users.json";

export type AuthResult = {
  user: User;
  token: string;
};

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResult> => {
    if (shouldUseStaticData()) {
      console.log("Using static auth data for login");

      // simulate delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      const user = (staticUsersData as User[]).find(
        (u) => u.email === credentials.email,
      );

      if (!user) {
        throw new Error("Invalid email or password");
      }

      // In static mode, we accept any password
      console.log(`Static login successful for ${user.email}`);

      return {
        user,
        token: user.token || "static-demo-token",
      };
    }

    console.log("User authenticating with API");
    const authResponse = await authApi.login(credentials);

    const apiUser = await authApi.getCurrentUser(authResponse.token);

    const user = {
      ...apiUser,
      updated_at: apiUser.created_at, // fallback
      token: authResponse.token,
      token_created: new Date().toISOString(),
    };

    return {
      user,
      token: authResponse.token,
    };
  },

  register: async (userData: RegisterData): Promise<User> => {
    if (shouldUseStaticData()) {
      throw new Error("Registration is not available in static mode");
    }

    console.log("Registering new user with API");
    return authApi.register(userData);
  },

  logout: async (token: string): Promise<void> => {
    if (shouldUseStaticData()) {
      console.log("Static logout (no-op)");
      // In static mode, we just simulate logout
      await new Promise((resolve) => setTimeout(resolve, 300));
      return;
    }

    console.log("Logging out with API");
    return authApi.logout(token);
  },

  getCurrentUser: async (token: string): Promise<User> => {
    if (shouldUseStaticData()) {
      await new Promise((resolve) => setTimeout(resolve, 200));

      const user = (staticUsersData as User[]).find((u) => u.token === token);
      if (!user) {
        throw new Error("Invalid token");
      }

      return user;
    }

    const user = await authApi.getCurrentUser(token);

    return {
      ...user,
      updated_at: user.created_at, // Use created_at as fallback
      token: token,
      token_created: new Date().toISOString(),
    };
  },

  deleteUser: async (token: string, userId: string): Promise<void> => {
    if (shouldUseStaticData()) {
      throw new Error("User deletion is not available in static mode");
    }

    console.log(`Deleting user ${userId} with API`);
    return authApi.deleteUser(token, userId);
  },

  // we're gonna use localstorage to for token storage
  getStoredToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("auth_token");
  },

  setStoredToken: (token: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem("auth_token", token);
  },

  removeStoredToken: (): void => {
    if (typeof window === "undefined") return;
    localStorage.removeItem("auth_token");
  },
};
