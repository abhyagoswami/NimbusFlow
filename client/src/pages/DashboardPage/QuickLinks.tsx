import { DashboardHeading } from "@/pages/DashboardPage/DashboardHeading";
import { QuickLinkCard } from "@/pages/DashboardPage/QuickLinkCard";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Plus, UserPlus, Calendar, Users } from "lucide-react";

type QuickLinksProps = {
  className?: string;
};

export const QuickLinks = ({ className }: QuickLinksProps) => {
  const handleCreateProject = () => {
    // Navigate to create project page
    console.log("Creating new project...");
  };

  const handleInviteGuest = () => {
    // Navigate to invite guest page
    console.log("Inviting guest...");
  };

  const handleManageEvents = () => {
    // Navigate to events management
    console.log("Managing events...");
  };

  const handleViewGuests = () => {
    // Navigate to guests page
    console.log("Viewing guests...");
  };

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
              buttonText="Create"
              onAction={handleCreateProject}
            />

            <QuickLinkCard
              icon={UserPlus}
              title="Invite a guest to your event"
              buttonText="Invite"
              onAction={handleInviteGuest}
            />

            <QuickLinkCard
              icon={Calendar}
              title="Manage your event schedules"
              buttonText="Manage"
              onAction={handleManageEvents}
            />

            <QuickLinkCard
              icon={Users}
              title="View all your guests"
              buttonText="View"
              onAction={handleViewGuests}
            />
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};
