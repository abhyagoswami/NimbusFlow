import { DashboardHeading } from "@/pages/DashboardPage/DashboardHeading";
import { QuickLinkCard } from "@/pages/DashboardPage/QuickLinkCard";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, UserPlus, Calendar, Users } from "lucide-react";

type QuickLinksProps = {
  className?: string;
};

export const QuickLinks = ({ className }: QuickLinksProps) => {
  return (
    <div className={cn("flex flex-col gap-4 w-full", className)}>
      <div>
        <DashboardHeading
          heading="Jump Right In"
          subHeading="Easily organize events and invite guests"
        />
      </div>
      <div className="w-full">
        <ScrollArea className="h-[400px] w-full">
          <div className="space-y-4 p-1 w-full">
            <QuickLinkCard
              icon={Plus}
              title="Create a new event project"
              to="/projects"
              description="Start planning your next event"
            />

            <QuickLinkCard
              icon={UserPlus}
              title="Invite a guest to your event"
              to="/guests"
              description="Add new guests to your guest list"
            />

            <QuickLinkCard
              icon={Calendar}
              title="Manage your event schedules"
              to="/projects"
              description="View and organize your events"
            />

            <QuickLinkCard
              icon={Users}
              title="View all your guests"
              to="/guests"
              description="See your complete guest list"
            />
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};
