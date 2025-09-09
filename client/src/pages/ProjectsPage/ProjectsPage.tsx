import { ProjectHeader } from "@/pages/ProjectsPage/ProjectHeader";
import { ProjectCard } from "@/pages/ProjectsPage/ProjectCard";
import { ProjectCardSkeleton } from "@/pages/ProjectsPage/ProjectCardSkeleton";
import { EventErrorFallback } from "@/components/EventErrorFallback";
import { Link } from "react-router";
import React from "react";
import { useProjects } from "@/hooks/useProjects";

const NUM_IMAGES = 3;

export const ProjectsPage = () => {
  const { data: projects, isLoading, error, refetch } = useProjects();

  const [filterValue, setFilterValue] = React.useState("");

  if (isLoading) {
    return (
      <div className="space-y-6">
        <ProjectHeader projects={[]} setFilterValue={setFilterValue} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ProjectCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <EventErrorFallback
        error={error.message}
        onRetry={() => refetch()}
        title="Unable to Load Your Event Projects"
      />
    );
  }

  // Use API data (projects will be defined here since we handled loading/error states)
  const filteredProjects = (projects || []).filter((project) =>
    project.title.toLowerCase().includes(filterValue.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <ProjectHeader
        projects={projects || []}
        setFilterValue={setFilterValue}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, idx) => (
          <Link
            key={project.id}
            to={`/sandbox/${project.id}`}
            tabIndex={0}
            aria-label={`Webpage redirect link to project ${project.title}`}
            className="focus:outline-none focus:ring-2 focus:ring-primary rounded-xl"
            style={{ display: "block" }}
          >
            <ProjectCard
              project={project}
              imgSrc={`/floorplan${(idx % NUM_IMAGES) + 1}.png`}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};
