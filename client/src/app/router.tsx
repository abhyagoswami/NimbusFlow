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
import { InviteForm } from "@/pages/InviteForm";
import { ScrollProgress } from "@/components/magicui/scroll-progress";
import { ProtectedRoute } from "@/contexts/AuthContext";
import { ForbiddenAlert } from "@/components/ForbiddenAlert";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Invite form route - standalone without main layout */}
        <Route path="/invite/:projectId/:guestId" element={<InviteForm />} />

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
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute
                      requiredRole="staff"
                      fallback={<ForbiddenAlert />}
                    >
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/projects"
                  element={
                    <ProtectedRoute
                      requiredRole="staff"
                      fallback={<ForbiddenAlert />}
                    >
                      <ProjectsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/guests"
                  element={
                    <ProtectedRoute
                      requiredRole="staff"
                      fallback={<ForbiddenAlert />}
                    >
                      <GuestsPage />
                    </ProtectedRoute>
                  }
                />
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
