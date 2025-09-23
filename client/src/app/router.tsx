import { BrowserRouter, Routes, Route } from "react-router";
import { MainLayout } from "@/components/layouts/MainLayout/MainLayout";
import { SandboxLayout } from "@/components/layouts/SandboxLayout";
import { HomePage } from "@/pages/HomePage";
import { DashboardPage } from "@/pages/DashboardPage/DashboardPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { GuestsPage } from "@/pages/GuestsPage";
import { LivePage } from "@/pages/LivePage/LivePage";
import { SandboxPage } from "@/pages/SandboxPage/SandboxPage";
import { DocumentationPage } from "@/pages/DocumentationPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { SignInPage } from "@/pages/SignInPage";
import { ScrollProgress } from "@/components/magicui/scroll-progress";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Sandbox route with its own layout */}
        <Route
          path="/sandbox/:id"
          element={
            <SandboxLayout>
              <SandboxPage />
            </SandboxLayout>
          }
        />

        {/* All other routes with MainLayout */}
        <Route
          path="/documentation"
          element={
            <MainLayout>
              <ScrollProgress className="top-[65px]" />
              <DocumentationPage />
            </MainLayout>
          }
        />
        <Route
          path="/*"
          element={
            <MainLayout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/guests" element={<GuestsPage />} />
                <Route path="/live" element={<LivePage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/signin" element={<SignInPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};
