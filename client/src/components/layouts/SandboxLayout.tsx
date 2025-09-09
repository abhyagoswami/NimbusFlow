import { DataSourceIndicator } from "@/components/DataSourceIndicator";
import { Footer } from "@/components/layouts/MainLayout/Footer";
import { NavHeader } from "@/components/layouts/MainLayout/NavHeader";
import { Toaster } from "@/components/ui/sonner";
import React from "react";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const SandboxLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <main className="flex-1 px-4">
        <div className="px-4 mx-auto py-6 relative max-w-[1280px]">
          <DataSourceIndicator />
          {children}
        </div>
      </main>
      <Toaster />

      <Footer />
    </div>
  );
};
