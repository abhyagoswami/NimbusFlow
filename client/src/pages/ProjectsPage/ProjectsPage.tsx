import { ProjectHeader } from "@/pages/ProjectsPage/ProjectHeader";
import { ProjectCard } from "@/pages/ProjectsPage/ProjectCard";
import { ProjectCardSkeleton } from "@/pages/ProjectsPage/ProjectCardSkeleton";
import { EventErrorFallback } from "@/components/EventErrorFallback";
import CreateProjectForm from "@/pages/ProjectsPage/CreateProjectForm";
import { Link } from "react-router";
import React from "react";
import { useProjects, useCreateProject } from "@/hooks/useProjects";
import type { Project } from "@/types/Project";

export const ProjectsPage = () => {
  const { data: projects, isLoading, error, refetch } = useProjects();
  const createProject = useCreateProject();

  const [filterValue, setFilterValue] = React.useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = React.useState(false);

  const handleCreateProject = async (
    projectData: Omit<Project, "id" | "created_at" | "updated_at">,
  ) => {
    try {
      await createProject.mutateAsync(projectData);
    } catch (error) {
      console.error("Failed to create project:", error);
      throw error;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <ProjectHeader
          projects={[]}
          setFilterValue={setFilterValue}
          onCreateProject={() => setIsCreateModalOpen(true)}
        />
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
  const filteredProjects = [...(projects || [])]
    .filter((project) =>
      project.title.toLowerCase().includes(filterValue.toLowerCase()),
    )
    .sort(
      (a, b) =>
        // latest first
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    );

  return (
    <div className="space-y-6">
      <ProjectHeader
        projects={filteredProjects}
        setFilterValue={setFilterValue}
        onCreateProject={() => setIsCreateModalOpen(true)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            to={`/sandbox/${project.id}`}
            tabIndex={0}
            aria-label={`Webpage redirect link to project ${project.title}`}
            className="focus:outline-none focus:ring-2 focus:ring-primary rounded-xl"
            style={{ display: "block" }}
          >
            <ProjectCard project={project} />
          </Link>
        ))}
      </div>
      <CreateProjectForm
        open={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        onSave={handleCreateProject}
        isSaving={createProject.isPending}
      />
    </div>
  );
};
