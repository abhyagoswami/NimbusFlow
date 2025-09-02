import * as Typography from "@/components/ui/typography";
import type { Project } from "@/types/Project";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronDownIcon } from "lucide-react";

type GuestHeaderProps = {
  projects: Project[];
};
// TODO: Make project selection functional with backend api
export const GuestHeader = ({ projects }: GuestHeaderProps) => {
  const [selectedProject, setSelectedProject] = React.useState(
    projects[0]?.title || "",
  );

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
              {selectedProject || "Select Project"}{" "}
              <ChevronDownIcon className="ml-2" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {projects.map((project) => (
              <DropdownMenuItem
                key={project.id}
                onClick={() => setSelectedProject(project.title)}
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
