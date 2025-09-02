import { DashboardHeading } from "@/pages/DashboardPage/DashboardHeading";
import { cn } from "@/lib/utils";
import { AnimatedList } from "@/components/magicui/animated-list";
import { ActivityCard } from "@/pages/DashboardPage/ActivityCard";
import { Separator } from "@/components/ui/separator";
import type { Activity } from "@/types/Activity";
import activityData from "@/pages/DashboardPage/data/activity.json";
import { ScrollArea } from "@/components/ui/scroll-area";

type SideDashboardProps = {
  className?: string;
};

export const ActivityFeed = ({ className }: SideDashboardProps) => {
  const activities = activityData as Activity[];
  // Show only the first 5 activities
  const recentActivities = activities
    .filter((activity) => activity.guest.status !== "staff")
    .slice(0, 10)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div>
        <DashboardHeading
          heading="What's happening"
          subHeading="Stay updated with the latest activity and insights"
        />
      </div>
      <div>
        <ScrollArea className="h-[475px]">
          <AnimatedList delay={200} className="flex justify-center gap-4">
            {recentActivities.map((activity, _index) => (
              <>
                <ActivityCard key={activity.id} activity={activity} />
                <Separator className="mt-4" />
              </>
            ))}
          </AnimatedList>
        </ScrollArea>
      </div>
    </div>
  );
};
