import { ProjectHeader } from "@/pages/ProjectsPage/ProjectHeader";
import { ProjectCard } from "@/pages/ProjectsPage/ProjectCard";
import projectsData from "@/pages/ProjectsPage/data/projects.json";
import type { Project } from "@/types/Project";
import { Link } from "react-router";
import React from "react";

// ! TEMPORARY
const ORIGINAL_PROJECTS = projectsData as Project[];
const NUM_IMAGES = 3;

export const ProjectsPage = () => {
  // Source of truth - original data from API
  const [originalProjects, setOriginalProjects] = React.useState<Project[]>([]);
  // Display state - what's currently shown (filtered or full list)
  const [displayedProjects, setDisplayedProjects] = React.useState<Project[]>(
    [],
  );

  const filterProjectsBySearch = (searchValue: string) => {
    const filtered = searchValue
      ? originalProjects.filter((project) =>
          project.title.toLowerCase().includes(searchValue.toLowerCase()),
        )
      : originalProjects;
    setDisplayedProjects(filtered);
  };

  // ! TEMPORARY UNTIL WE GET REACT QUERY - Simulate API call
  React.useEffect(() => {
    // This would be your API call
    // const fetchProjects = async () => {
    //   const response = await api.getProjects();
    //   setOriginalProjects(response.data);
    //   setDisplayedProjects(response.data);
    // };
    // fetchProjects();

    // For now, using static data
    setOriginalProjects(ORIGINAL_PROJECTS);
    setDisplayedProjects(ORIGINAL_PROJECTS);
  }, []);

  return (
    <div className="space-y-6">
      <ProjectHeader
        projects={originalProjects}
        filterProjectsBySearch={filterProjectsBySearch}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedProjects.map((project, idx) => (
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
