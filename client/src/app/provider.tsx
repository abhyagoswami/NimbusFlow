import { ThemeProvider } from "@/components/theme-provider";
import { queryConfig } from "@/lib/react-query";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/contexts/AuthContext";
import { AuthEventHandler } from "@/components/AuthEventHandler";
import React from "react";

type AppProviderProps = {
  children: React.ReactNode;
};

export const AppProvider = ({ children }: AppProviderProps) => {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: queryConfig,
      }),
  );

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AuthEventHandler />
          <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
            {children}
          </ThemeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </>
  );
};
