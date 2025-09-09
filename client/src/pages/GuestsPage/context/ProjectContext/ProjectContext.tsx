import React, { useState, useEffect } from "react";
import type { Project } from "@/types/Project";
import {
  ProjectContext,
  type ProjectContextType,
} from "@/pages/GuestsPage/context/ProjectContext/useProjectContext";

const PROJECT_STORAGE_KEY = "guestPage-selectedProject";

interface ProjectProviderProps {
  children: React.ReactNode;
  initialProjects: Project[];
}

export const ProjectProvider: React.FC<ProjectProviderProps> = ({
  children,
  initialProjects,
}) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [selectedProject, setSelectedProjectState] = useState<Project | null>(
    null,
  );

  // Initialize selected project from localStorage or first project
  useEffect(() => {
    if (projects.length === 0) return;

    const savedProjectId = localStorage.getItem(PROJECT_STORAGE_KEY);

    if (savedProjectId) {
      // Try to find the saved project in the current projects list
      const savedProject = projects.find((p) => p.id === savedProjectId);
      if (savedProject) {
        setSelectedProjectState(savedProject);
        return;
      }
    }

    // Fallback to first project if no saved project or saved project not found
    setSelectedProjectState(projects[0]);
  }, [projects]);

  // Save selected project to localStorage
  const setSelectedProject = (project: Project) => {
    setSelectedProjectState(project);
    localStorage.setItem(PROJECT_STORAGE_KEY, project.id);
  };

  const value: ProjectContextType = {
    selectedProject,
    setSelectedProject,
    projects,
    setProjects,
  };

  return (
    <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>
  );
};
