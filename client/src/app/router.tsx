import { BrowserRouter, Routes, Route } from "react-router";
import { MainLayout } from "@/components/layouts/MainLayout/MainLayout";
import { HomePage } from "@/pages/HomePage";
import { DashboardPage } from "@/pages/DashboardPage/DashboardPage";
import { ProjectsPage } from "@/pages/ProjectsPage";
import { GuestsPage } from "@/pages/GuestsPage";
import { LivePage } from "@/pages/LivePage";
import { SandboxPage } from "@/pages/SandboxPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProfilePage } from "@/pages/ProfilePage";
import { SignInPage } from "@/pages/SignInPage";

export const Router = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/guests" element={<GuestsPage />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/sandbox/:id" element={<SandboxPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};
