import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authService, type AuthResult } from "@/services/auth";
import type { User } from "@/types/User";
import type { LoginCredentials, RegisterData } from "@/api/auth";
import { toast } from "sonner";

export const authKeys = {
  all: ["auth"] as const,
  user: () => [...authKeys.all, "user"] as const,
  currentUser: (token: string) => [...authKeys.user(), token] as const,
};

export const useCurrentUser = () => {
  const storedToken = authService.getStoredToken();

  return useQuery({
    queryKey: authKeys.currentUser(storedToken || ""),
    queryFn: () => {
      if (!storedToken) {
        throw new Error("No authentication token found");
      }
      return authService.getCurrentUser(storedToken);
    },
    enabled: !!storedToken,
    retry: (failureCount, error) => {
      if (error && "status" in error && typeof error.status === "number") {
        if (error.status === 401 || error.status === 403) {
          authService.removeStoredToken();
          return false;
        }
      }
      return failureCount < 2;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginCredentials): Promise<AuthResult> =>
      authService.login(credentials),
    onSuccess: (authResult) => {
      authService.setStoredToken(authResult.token);

      queryClient.setQueryData(
        authKeys.currentUser(authResult.token),
        authResult.user,
      );

      queryClient.invalidateQueries({ queryKey: authKeys.user() });
    },
    onError: (error) => {
      console.error("Login error:", error);

      let errorMessage = "Login failed. Please try again.";
      if (error instanceof Error) {
        if (error.message.includes("Invalid email or password")) {
          errorMessage = "Invalid email or password.";
        } else if (error.message.includes("connect")) {
          errorMessage =
            "Unable to connect to server. Please check your internet connection.";
        }
      }

      toast.error(errorMessage);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (userData: RegisterData): Promise<User> =>
      authService.register(userData),
    onError: (error) => {
      console.error("Registration error:", error);

      let errorMessage = "Registration failed. Please try again.";
      if (error instanceof Error) {
        if (error.message.includes("already exists")) {
          errorMessage = "An account with this email already exists.";
        } else if (error.message.includes("connect")) {
          errorMessage =
            "Unable to connect to server. Please check your internet connection.";
        }
      }

      toast.error(errorMessage);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (): Promise<void> => {
      const token = authService.getStoredToken();
      if (!token) {
        return Promise.resolve();
      }
      return authService.logout(token);
    },
    onSuccess: () => {
      authService.removeStoredToken();

      queryClient.removeQueries({ queryKey: authKeys.all });

      queryClient.clear();

      toast.success("Logged out successfully");
    },
    onError: (error) => {
      console.error("Logout error:", error);

      authService.removeStoredToken();
      queryClient.removeQueries({ queryKey: authKeys.all });
      queryClient.clear();

      toast.error("Logout completed (with errors)");
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string): Promise<void> => {
      const token = authService.getStoredToken();
      if (!token) {
        throw new Error("No authentication token found");
      }
      return authService.deleteUser(token, userId);
    },
    onSuccess: () => {
      authService.removeStoredToken();

      queryClient.clear();

      toast.success("Account deleted successfully");
    },
    onError: (error) => {
      console.error("Delete user error:", error);

      let errorMessage = "Failed to delete account. Please try again.";
      if (error instanceof Error) {
        if (error.message.includes("Forbidden")) {
          errorMessage = "You don't have permission to delete this account.";
        } else if (error.message.includes("connect")) {
          errorMessage =
            "Unable to connect to server. Please check your internet connection.";
        }
      }

      toast.error(errorMessage);
    },
  });
};

export const useIsAuthenticated = () => {
  const { data: user, isLoading, error } = useCurrentUser();

  return {
    isAuthenticated: !!user && !error,
    isLoading,
    user,
  };
};

export const useHasRole = (requiredRole: "staff" | "admin") => {
  const { user, isAuthenticated } = useIsAuthenticated();

  if (!isAuthenticated || !user) {
    return false;
  }

  if (user.role === "admin") {
    return true;
  }

  // Check specific role
  return user.role === requiredRole;
};
