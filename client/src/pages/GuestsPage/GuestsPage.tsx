import { GuestHeader } from "@/pages/GuestsPage/GuestHeader";
import { EventErrorFallback } from "@/components/EventErrorFallback";
import { GuestList } from "@/pages/GuestsPage/GuestList";
import { useProjects } from "@/hooks/useProjects";
import { ProjectProvider } from "@/pages/GuestsPage/context/ProjectContext/ProjectContext";
import Typography from "@/components/ui/typography";

export const GuestsPage = () => {
  const { data: projects, isLoading, error, refetch } = useProjects();

  if (isLoading) {
    return (
      <header className="flex flex-col py-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-left">
          <Typography.H1 className="text-3xl">Guest List</Typography.H1>
          <Typography.Muted className="text-lg">
            View and manage all your event guests in one place.
          </Typography.Muted>
        </div>
        <div className="flex items-center gap-2">
          <Typography.P className="text-sm">Project:</Typography.P>
          <div className="h-9 px-4 py-2 border border-input bg-background rounded-md text-sm">
            Loading...
          </div>
        </div>
      </header>
    );
  }

  if (error) {
    return <EventErrorFallback error={error.message} onRetry={refetch} />;
  }

  return (
    <ProjectProvider initialProjects={projects || []}>
      <GuestHeader />
      <GuestList />
    </ProjectProvider>
  );
};
