import { EventErrorFallback } from "@/components/EventErrorFallback";
import { useProject } from "@/hooks/useProjects";
import { SidebarLayout } from "@/pages/SandboxPage/layouts/SidebarLayout";
import { SandboxPlayground } from "@/pages/SandboxPage/SandboxPlayground";
import { useParams } from "react-router";

export const SandboxPage = () => {
  const { id } = useParams();
  const { data: project, isLoading, error, refetch } = useProject(id ?? "");

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !project) {
    return (
      <EventErrorFallback
        error={
          !project
            ? "Project not found"
            : (error?.message ?? "Something unexpected happened")
        }
        onRetry={refetch}
      />
    );
  }

  return (
    <SidebarLayout>
      <SandboxPlayground project={project} />
    </SidebarLayout>
  );
};
