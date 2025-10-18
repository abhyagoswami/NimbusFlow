import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { Badge } from "@/components/ui/badge";
import * as Typography from "@/components/ui/typography";
import { formatDate } from "@/helpers/format-date";
import { DaysTillActiveProgressBar } from "@/pages/ProjectsPage/DaysTillActiveProgressBar";
import { FloorplanPreview } from "@/pages/ProjectsPage/FloorplanPreview";
import type { Project } from "@/types/Project";

const statusStyles: Record<Project["status"], string> = {
  planning: "bg-yellow-100 text-yellow-800",
  active: "bg-green-100 text-green-800",
  completed: "bg-blue-100 text-blue-800",
  archived: "bg-gray-100 text-gray-700",
};

export type ProjectCardProps = {
  project: Project;
  imgSrc?: string; // Optional fallback - we'll use FloorplanPreview instead
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <CardContainer>
      <CardBody className="bg-card relative group/card  dark:hover:shadow-2xl dark:hover:shadow-pink-500/[0.1] dark:border-white/[0.2] h-auto rounded-xl p-6 border shadow-sm outline-ring space-y-4 w-full">
        <div className="flex justify-between items-center">
          <CardItem
            translateZ="50"
            className="text-xl font-bold text-neutral-600 dark:text-white"
          >
            <Typography.H3>{project.title}</Typography.H3>
          </CardItem>
          <CardItem translateZ="50" className="text-xs font-medium">
            <Badge
              className={`px-3 py-1 rounded-full capitalize ${
                statusStyles[project.status]
              }`}
            >
              {project.status}
            </Badge>
          </CardItem>
        </div>
        <CardItem translateZ="60" className="text-start">
          <Typography.Muted className="text-sm line-clamp-2">
            {project.description}
          </Typography.Muted>
        </CardItem>
        <CardItem translateZ="75" className="w-full ">
          <div className="w-full h-48 rounded-xl group-hover/card:shadow-xl overflow-hidden">
            {/* failsafe, since we don't have walls, tables or custom tables supported yet */}
            {project?.floorplandata &&
              Object.keys(project.floorplandata).length > 0 && (
                <FloorplanPreview
                  floorplandata={project.floorplandata}
                  width={320}
                  height={192}
                  className="w-full h-full"
                />
              )}
          </div>
        </CardItem>
        <CardItem className="w-full" translateZ="60">
          <DaysTillActiveProgressBar activeAtDate={project.active_at} />
        </CardItem>
        <div className="flex justify-between items-center ">
          <CardItem
            translateZ={20}
            translateX={-10}
            as="p"
            className="text-xs text-secondary"
          >
            {project?.members?.length ?? 0} Members
          </CardItem>
          <CardItem
            translateZ={20}
            translateX={10}
            as="p"
            className="text-xs text-secondary"
          >
            Updated: {formatDate(project.updated_at)}
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
};
