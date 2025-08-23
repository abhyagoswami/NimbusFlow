import * as Typography from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import React from "react";
import type { Project } from "@/types/Project";
import { useNavigate } from "react-router";

export type ProjectHeaderProps = {
  projects: Project[];
  filterProjectsBySearch: (searchValue: string) => void;
};

const STATUSES = ["Planning", "Active", "Completed", "Archived"] as const;

export const ProjectHeader = ({
  projects,
  filterProjectsBySearch,
}: ProjectHeaderProps) => {
  const [searchValue, setSearchValue] = React.useState("");
  const [isInputFocused, setIsInputFocused] = React.useState(false);
  const filterProjectsByStatus = (status: (typeof STATUSES)[number]) =>
    projects.filter((project) => project.status === status);

  const handleBlur = () => {
    // Small delay to allow onSelect to fire first
    setTimeout(() => {
      setIsInputFocused(false);
    }, 150);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    // Prevent blur when clicking on dropdown items
    e.preventDefault();
  };

  return (
    <header className="flex flex-col py-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-left">
        <Typography.H1>Projects</Typography.H1>
        <Typography.Muted className="text-lg">
          Create, edit and manage your floorplans
        </Typography.Muted>
      </div>
      <div className="flex flex-col gap-2 items-end sm:flex-row sm:items-center">
        <div className="relative">
          <Command>
            <CommandInput
              placeholder="Search projects..."
              value={searchValue}
              onValueChange={(searchValue) => {
                setSearchValue(searchValue);
                filterProjectsBySearch(searchValue);
              }}
              onFocus={() => setIsInputFocused(true)}
              onBlur={handleBlur}
            />
            {isInputFocused && (
              <CommandList
                className="absolute top-full left-0 right-0 z-50 mt-1 dark:bg-background/85 backdrop-blur-md bg-popover border rounded-md shadow-lg text-left"
                onMouseDown={handleMouseDown}
              >
                <CommandEmpty>No results found.</CommandEmpty>
                {STATUSES.map((status) => (
                  <React.Fragment key={status}>
                    <ProjectCommandGroup
                      title={status}
                      projects={filterProjectsByStatus(status)}
                    />
                  </React.Fragment>
                ))}
              </CommandList>
            )}
          </Command>
        </div>
        <Button variant="default">Create Project</Button>
      </div>
    </header>
  );
};

function ProjectCommandGroup({
  title,
  projects,
}: {
  title: string;
  projects: Project[];
}) {
  const navigate = useNavigate();

  return (
    <CommandGroup heading={title}>
      {projects.map((project) => (
        <CommandItem
          className="cursor-pointer"
          key={project.id}
          onSelect={() => navigate(`/sandbox/${project.id}`)}
        >
          {project.title}
        </CommandItem>
      ))}
    </CommandGroup>
  );
}
