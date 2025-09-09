import { ExternalLink, MailPlus } from "lucide-react";
import * as Typography from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import type { Activity } from "@/types/Activity";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ActivityCardProps = {
  activity: Activity;
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

const getActivityMessage = (guest: Activity["guest"]) => {
  const action =
    guest.status === "accepted"
      ? "accepted"
      : guest.status === "declined"
        ? "declined"
        : guest.status === "invited"
          ? "was invited"
          : "joined";

  return `${guest.name} ${action}!`;
};

export const ActivityCard = ({ activity }: ActivityCardProps) => {
  return (
    <div className="flex items-center px-2 gap-2">
      <div className="w-[20%] text-start flex flex-col gap-1">
        <Typography.Muted className="sm:text-xs">
          {formatDate(activity.date)}
        </Typography.Muted>
        <Typography.Small className="text-xs sm:text-xs font-bold">
          {formatTime(activity.date)}
        </Typography.Small>
      </div>
      <div className="flex-1 flex flex-col gap-1 text-start min-w-0">
        <Tooltip>
          <TooltipTrigger className="text-start">
            <Typography.Medium className="text-sm lg:text-base font-semibold truncate max-w-max md:max-w-[180px] xl:max-w-[200px]">
              {getActivityMessage(activity.guest)}
            </Typography.Medium>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            className="bg-accent text-accent-foreground"
          >
            <Typography.P className="text-xs">
              {getActivityMessage(activity.guest)}
            </Typography.P>
          </TooltipContent>
        </Tooltip>
        <Typography.Muted className="text-[10px] lg:text-xs truncate">
          {activity.project.title}
        </Typography.Muted>
      </div>
      <div className="w-[20%] flex">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className="rounded-full w-6 h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9"
              size="icon"
            >
              <MailPlus />
            </Button>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            className="bg-accent text-accent-foreground"
          >
            <Typography.P className="text-xs">
              Email {activity.guest.name}
            </Typography.P>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              className="rounded-full w-6 h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9"
              size="icon"
            >
              <ExternalLink />
            </Button>
          </TooltipTrigger>
          <TooltipContent
            side="top"
            className="bg-accent text-accent-foreground"
          >
            <Typography.P className="text-xs">
              View {activity.project.title}
            </Typography.P>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};
