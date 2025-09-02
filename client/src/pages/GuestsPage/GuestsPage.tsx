import { columns } from "@/pages/GuestsPage/guest-table/columns";
import { GuestListTable } from "@/pages/GuestsPage/guest-table/GuestListTable";
import type { Guest } from "@/types/Guest";
import usersStaticData from "@/pages/GuestsPage/data/guests.json";
import { GuestHeader } from "@/pages/GuestsPage/GuestHeader";
import projectStaticData from "@/pages/ProjectsPage/data/projects.json";
import type { Project } from "@/types/Project";

const getUserData = (): Guest[] => {
  return usersStaticData as Guest[];
};

const getProjectData = () => {
  return projectStaticData as Project[];
};

export const GuestsPage = () => {
  return (
    <div className="space-y-0">
      <GuestHeader projects={getProjectData()} />
      <div className="container mx-auto">
        <GuestListTable columns={columns} data={getUserData()} />
      </div>
    </div>
  );
};
