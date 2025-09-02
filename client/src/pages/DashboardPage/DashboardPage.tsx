import { MainDashBoardContent } from "@/pages/DashboardPage/MainDashboardContent";
import { ActivityFeed } from "@/pages/DashboardPage/ActivityFeed";
import { QuickLinks } from "@/pages/DashboardPage/QuickLinks";

export const DashboardPage = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[70%_30%] border-r-sidebar-border">
      <MainDashBoardContent />
      <div className="flex flex-col">
        <QuickLinks className="p-2" />
        <ActivityFeed className="p-2" />
      </div>
    </div>
  );
};
