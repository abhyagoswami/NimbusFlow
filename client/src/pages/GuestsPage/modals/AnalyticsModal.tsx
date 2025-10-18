import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type ChartConfig } from "@/components/ui/chart";
import { useGuests, useGuestsByEvent } from "@/hooks/useGuests";
import { useProjectContext } from "@/pages/GuestsPage/context/ProjectContext/useProjectContext";
import { BarChart3, Activity, MapPin, Star, Sparkles } from "lucide-react";
import {
  KPICards,
  OverviewTab,
  StatusTab,
  SeatingTab,
  InsightsTab,
  useAnalyticsData,
  useStatusChartData,
  useRoleChartData,
  useTableDistributionData,
} from "./analytics";

export const AnalyticsModal = () => {
  const { selectedProject } = useProjectContext();
  const {
    data: guestsByEvent = [],
    isLoading: isLoadingGuestsByEvent,
    error: errorGuestsByEvent,
  } = useGuestsByEvent(selectedProject?.id ?? "");
  const {
    data: guestsAll = [],
    isLoading: isLoadingGuests,
    error: errorGuests,
  } = useGuests();

  // fall back to all guests if no project is selected
  const guests = selectedProject ? guestsByEvent : guestsAll;
  const isLoading = selectedProject ? isLoadingGuestsByEvent : isLoadingGuests;
  const error = selectedProject ? errorGuestsByEvent : errorGuests;

  // Use the modular analytics hooks
  const analytics = useAnalyticsData(guests);
  const statusChartData = useStatusChartData(analytics);
  const roleChartData = useRoleChartData(analytics);
  const tableDistributionData = useTableDistributionData(analytics);

  const chartConfig: ChartConfig = {
    invited: {
      label: "Invited",
      color: "var(--chart-2)",
    },
    accepted: {
      label: "Accepted",
      color: "var(--chart-1)",
    },
    declined: {
      label: "Declined",
      color: "var(--chart-3)",
    },
    staff: {
      label: "Staff",
      color: "var(--chart-4)",
    },
    admin: {
      label: "Admin",
      color: "var(--chart-3)",
    },
    planner: {
      label: "Planner",
      color: "var(--chart-1)",
    },
    guest: {
      label: "Guest",
      color: "var(--chart-2)",
    },
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center gap-3">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
          <p className="text-muted-foreground">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-8 text-center text-muted-foreground">
        <p>Unable to load guest analytics</p>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="py-12 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 rounded-full bg-muted/20">
            <Sparkles className="h-12 w-12 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-muted-foreground">
              No Guest Data
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              {selectedProject
                ? `No guests found for "${selectedProject.title}". Start by inviting some guests!`
                : "No guests found. Start by creating a project and inviting guests!"}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 bg-gradient-to-br from-background via-background to-muted/20 min-h-[80vh]">
      {/* Header */}
      <div className="text-center space-y-6 animate-in fade-in-0 duration-700">
        {selectedProject ? (
          <div className="flex items-center justify-center gap-4">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-in slide-in-from-bottom-4 duration-500">
                {selectedProject.title} Analytics
              </h2>
              <p className="text-muted-foreground mt-2 animate-in slide-in-from-bottom-4 duration-700">
                Comprehensive insights into your event planning success
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-4">
            <div className="p-3 rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 animate-pulse">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-in slide-in-from-bottom-4 duration-500">
                Guest Analytics Dashboard
              </h2>
              <p className="text-muted-foreground mt-2 animate-in slide-in-from-bottom-4 duration-700">
                Complete overview of all your guest management activities
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Key Performance Indicators*/}
      <KPICards analytics={analytics} />

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid grid-cols-4 bg-muted/50 mx-auto w-fit">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="status" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Status
          </TabsTrigger>
          <TabsTrigger value="seating" className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Seating
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            Insights
          </TabsTrigger>
        </TabsList>

        <OverviewTab
          statusChartData={statusChartData}
          roleChartData={roleChartData}
          chartConfig={chartConfig}
        />

        <StatusTab analytics={analytics} chartConfig={chartConfig} />

        <SeatingTab
          analytics={analytics}
          tableDistributionData={tableDistributionData}
          chartConfig={chartConfig}
        />

        <InsightsTab analytics={analytics} />
      </Tabs>
    </div>
  );
};
