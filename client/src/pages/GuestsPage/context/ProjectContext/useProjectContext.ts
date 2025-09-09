import type { Project } from "@/types/Project";
import { createContext, useContext } from "react";

export type ProjectContextType = {
  selectedProject: Project | null;
  setSelectedProject: (project: Project) => void;
  projects: Project[];
  setProjects: (projects: Project[]) => void;
};

export const ProjectContext = createContext<ProjectContextType | undefined>(
  undefined,
);

export const useProjectContext = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error("useProjectContext must be used within a ProjectProvider");
  }
  return context;
};
