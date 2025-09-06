import { shouldUseStaticData } from "@/config";
import { projectsApi } from "@/api/projects";
import type { Project } from "@/types/Project";

// Import static data
import staticProjectsData from "@/data/projects.json";

export const projectsService = {
  getProjects: async (): Promise<Project[]> => {
    if (shouldUseStaticData()) {
      console.log("📁 Using static projects data");
      // Simulate API delay for realistic behavior
      await new Promise((resolve) => setTimeout(resolve, 500));
      return staticProjectsData as Project[];
    }

    console.log("🌐 Fetching projects from API");
    return projectsApi.getProjects();
  },

  getProject: async (id: string): Promise<Project> => {
    if (shouldUseStaticData()) {
      console.log(`📁 Using static project data for ID: ${id}`);
      await new Promise((resolve) => setTimeout(resolve, 300));

      const project = (staticProjectsData as Project[]).find(
        (p) => p.id === id,
      );
      if (!project) {
        throw new Error(`Project with ID ${id} not found in static data`);
      }
      return project;
    }

    console.log(`🌐 Fetching project ${id} from API`);
    return projectsApi.getProject(id);
  },

  createProject: async (
    projectData: Omit<Project, "id" | "created_at" | "updated_at">,
  ): Promise<Project> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot create projects in static mode");
    }

    return projectsApi.createProject(projectData);
  },

  updateProject: async (
    id: string,
    projectData: Partial<Project>,
  ): Promise<Project> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot update projects in static mode");
    }

    return projectsApi.updateProject(id, projectData);
  },

  deleteProject: async (id: string): Promise<void> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot delete projects in static mode");
    }

    return projectsApi.deleteProject(id);
  },
};
