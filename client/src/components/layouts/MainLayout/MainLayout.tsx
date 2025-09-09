import { DataSourceIndicator } from "@/components/DataSourceIndicator";
import { Footer } from "@/components/layouts/MainLayout/Footer";
import { NavHeader } from "@/components/layouts/MainLayout/NavHeader";
import { Toaster } from "@/components/ui/sonner";
import React from "react";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <main className="flex-1">
        <div className="px-2 sm:px-4 lg:px-6 container mx-auto py-6 relative">
          <DataSourceIndicator />
          {children}
        </div>
      </main>
      <Toaster />

      <Footer />
    </div>
  );
};
