import * as Typography from "@/components/ui/typography";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDownIcon } from "lucide-react";
import { useProjectContext } from "@/pages/GuestsPage/context/ProjectContext/useProjectContext";

export const GuestHeader = () => {
  const { selectedProject, setSelectedProject, projects } = useProjectContext();

  return (
    <header className="flex flex-col py-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-left">
        <Typography.H1>Guest List</Typography.H1>
        <Typography.Muted className="text-lg">
          View and manage all your event guests in one place.
        </Typography.Muted>
      </div>
      <div className="flex items-center gap-2">
        <div className="">
          <Typography.P className="text-sm">Project:</Typography.P>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {selectedProject?.title || "Select Project"}{" "}
              <ChevronDownIcon className="ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {projects.map((project) => (
              <DropdownMenuItem
                key={project.id}
                onClick={() => setSelectedProject(project)}
              >
                {project.title}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
