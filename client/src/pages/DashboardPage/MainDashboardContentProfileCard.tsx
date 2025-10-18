import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FolderPen, MailQuestion, RotateCw, Users } from "lucide-react";
import * as Typography from "@/components/ui/typography";
import { ShadowBadge } from "@/components/ui/shadow-badge";
import { Tooltip, TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipContent } from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface TooltipBadgeProps {
  icon: ReactNode;
  count: number;
  tooltip: string;
}

const TooltipBadge = ({ icon, count, tooltip }: TooltipBadgeProps) => {
  return (
    <Tooltip>
      <TooltipTrigger>
        <ShadowBadge className="rounded-full text-xs sm:text-sm">
          {icon}
          {count}
        </ShadowBadge>
      </TooltipTrigger>
      <TooltipContent className="p-2">
        <Typography.Small className="text-sm">
          {count} {tooltip}
        </Typography.Small>
      </TooltipContent>
    </Tooltip>
  );
};

export const MainDashboardContentProfileCard = () => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div>Loading user info...</div>;

  return (
    <Card className="border sm:w-[42.5%] lg:min-h-[400px] gap-8">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Profile</CardTitle>
        <Button variant="ghost" size="icon" className="rounded-full">
          <RotateCw />
        </Button>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex justify-center">
          <img
            src="https://freshc0w.github.io/odin-to-do-list/imgs/lazy-cow.gif"
            alt="User Avatar"
            className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full object-cover shadow-sm ring-2 ring-primary ring-offset-8 ring-offset-accent border"
          />
        </div>
        <div className="text-center">
          <Typography.Large className="">{user?.name}</Typography.Large>
          <p className="text-xs text-card-foreground">Event Manager</p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-row justify-center gap-4">
        <TooltipBadge icon={<FolderPen />} count={12} tooltip="Projects" />
        <TooltipBadge icon={<Users />} count={256} tooltip="Guests" />
        <TooltipBadge
          icon={<MailQuestion />}
          count={70}
          tooltip="Pending Invites"
        />
      </CardFooter>
    </Card>
  );
};
