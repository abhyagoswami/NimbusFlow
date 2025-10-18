import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { DashboardHeading } from "@/pages/DashboardPage/DashboardHeading";
import { UserRoundCog } from "lucide-react";

export const MainDashboardHeader = () => {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div>Loading user info...</div>;

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
      <div className="sm:text-start">
        <DashboardHeading
          heading={`Welcome, ${user?.name}`}
          subHeading="Your personal dashboard overview"
        />
      </div>
      <div className="flex gap-2 items-center">
        <Input
          type="search"
          placeholder="Search projects"
          className="rounded-full min-w-[225px]"
        />
        <Button variant="outline" size="icon" className="rounded-full">
          <UserRoundCog className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};
