import React, { createContext, useContext } from "react";
import {
  useCurrentUser,
  useLogin,
  useLogout,
  useRegister,
} from "@/hooks/useAuth";
import type { User } from "@/types/User";
import type { LoginCredentials, RegisterData } from "@/api/auth";

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: Error | null;

  login: (credentials: LoginCredentials) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => Promise<void>;

  hasRole: (role: "staff" | "admin") => boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
  children: React.ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { data: user, isLoading, error } = useCurrentUser();
  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const logoutMutation = useLogout();

  const login = async (credentials: LoginCredentials): Promise<void> => {
    return new Promise((resolve, reject) => {
      loginMutation.mutate(credentials, {
        onSuccess: () => resolve(),
        onError: (error) => reject(error),
      });
    });
  };

  const register = async (userData: RegisterData): Promise<void> => {
    return new Promise((resolve, reject) => {
      registerMutation.mutate(userData, {
        onSuccess: () => resolve(),
        onError: (error) => reject(error),
      });
    });
  };

  const logout = async (): Promise<void> => {
    return new Promise((resolve, reject) => {
      logoutMutation.mutate(undefined, {
        // redirect to signin page
        onSuccess: () => resolve(),
        onError: (error) => reject(error),
      });
    });
  };

  const hasRole = (role: "staff" | "admin"): boolean => {
    if (!user) return false;

    if (user.role === "admin") return true;

    return user.role === role;
  };

  const contextValue: AuthContextType = {
    user: user || null,
    isAuthenticated: !!user && !error,
    isLoading:
      isLoading ||
      loginMutation.isPending ||
      registerMutation.isPending ||
      logoutMutation.isPending,
    error: error as Error | null,

    login,
    register,
    logout,

    hasRole,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

type ProtectedRouteProps = {
  children: React.ReactNode;
  requiredRole?: "staff" | "admin";
  fallback?: React.ReactNode;
};

// component to protect certain routes with specific roles
export const ProtectedRoute = ({
  children,
  requiredRole,
  fallback,
}: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading, hasRole } = useAuth();

  if (isLoading) {
    return fallback || <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return fallback || <div>Please log in to access this page.</div>;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return (
      fallback || <div>You don't have permission to access this page.</div>
    );
  }

  return <>{children}</>;
};
