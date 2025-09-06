import { columns } from "@/pages/GuestsPage/guest-table/columns";
import { GuestListTable } from "@/pages/GuestsPage/guest-table/GuestListTable";
import { GuestTableSkeleton } from "@/pages/GuestsPage/GuestTableSkeleton";
import { GuestHeader } from "@/pages/GuestsPage/GuestHeader";
import projectStaticData from "@/data/projects.json";
import type { Project } from "@/types/Project";
import { useGuests } from "@/hooks/useGuests";

const getProjectData = () => {
  return projectStaticData as Project[];
};

export const GuestsPage = () => {
  const { data: guests, isLoading, error } = useGuests();

  if (isLoading) {
    return (
      <div className="space-y-0">
        <GuestHeader projects={getProjectData()} />
        <div className="container mx-auto">
          <GuestTableSkeleton rows={10} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive">
            Failed to load guests: {error.message}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      <GuestHeader projects={getProjectData()} />
      <div className="container mx-auto">
        <GuestListTable columns={columns} data={guests || []} />
      </div>
    </div>
  );
};
