import { Footer } from "@/components/layouts/MainLayout/Footer";
import { NavHeader } from "@/components/layouts/MainLayout/NavHeader";
import React from "react";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <main className="flex-1">
        <div className="px-4 sm:px-6 lg:px-8 container mx-auto py-6">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
};
