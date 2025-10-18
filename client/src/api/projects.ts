import { apiClient } from "@/lib/api-client";
import type { Project } from "@/types/Project";

type ProjectInput = Omit<Project, "id" | "created_at" | "updated_at">;

export const projectsApi = {
  // Get all projects
  getProjects: async (): Promise<Project[]> => {
    return apiClient.get<Project[]>("/projects");
  },

  // Get a single project by ID
  getProject: async (id: string): Promise<Project> => {
    return apiClient.get<Project>(`/project/${id}`);
  },

  // Create a new project
  createProject: async (projectData: ProjectInput): Promise<Project> => {
    const payload = {
      title: projectData.title,
      description: projectData.description,
      status: projectData.status,
      timezone: projectData.timezone,
      venue_name: projectData.venue_name,
      venue_address: projectData.venue_address,
      venue_info: projectData.venue_info,
      // server expects start_date/end_date in body
      start_date: projectData.starts_at,
      end_date: projectData.ends_at,
      // include canonical fields as well for compatibility
      starts_at: projectData.starts_at,
      ends_at: projectData.ends_at,
      active_at: projectData.active_at,
      settings: projectData.settings,
      floorplandata: projectData.floorplandata,
      members: projectData.members,
      org_id: projectData.org_id,
    };

    console.log("payload", payload);

    return apiClient.post<Project>("/project", payload);
  },

  // Update a project
  updateProject: async (
    id: string,
    projectData: Partial<Project>,
  ): Promise<Project> => {
    const payload = {
      ...projectData,
      start_date: projectData.starts_at,
      end_date: projectData.ends_at,
    };
    return apiClient.put<Project>(`/project/${id}`, payload);
  },

  // Delete a project
  deleteProject: async (id: string): Promise<Project> => {
    const result = await apiClient.delete<{
      message: string;
      project: Project;
    }>(`/project/${id}`);
    return result.project;
  },
};
