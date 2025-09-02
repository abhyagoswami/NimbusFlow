import { MainDashboardHeader } from "@/pages/DashboardPage/MainDashboardHeader";
import { MainDashboardContentProfileCard } from "@/pages/DashboardPage/MainDashboardContentProfileCard";
import { MainDashboardContentChartCard } from "@/pages/DashboardPage/MainDashboardContentChartCard";
import { type ChartConfig } from "@/components/ui/chart";
import { Card, CardContent } from "@/components/ui/card";
import * as Typography from "@/components/ui/typography";
import { MainDashBoardContentCollabCard } from "@/pages/DashboardPage/MainDashboardContentCollabCard";
import { MainDashboardCalendar } from "@/pages/DashboardPage/MainDashboardCalendar";

// Sample data for first chart (Event Status)
const eventStatusData = [
  { status: "active", events: 8, fill: "var(--chart-1)" },
  { status: "planning", events: 12, fill: "var(--chart-2)" },
  { status: "completed", events: 23, fill: "var(--chart-3)" },
  { status: "archived", events: 35, fill: "var(--chart-4)" },
];

const eventStatusConfig = {
  events: {
    label: "Events",
  },
  active: {
    label: "Active",
    color: "var(--chart-1)",
  },
  planning: {
    label: "Planning",
    color: "var(--chart-2)",
  },
  completed: {
    label: "Completed",
    color: "var(--chart-3)",
  },
  archived: {
    label: "Archived",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

// Sample data for second chart (Guest Types)
const guestTypesData = [
  { status: "staff", guests: 67, fill: "var(--chart-1)" },
  { status: "invited", guests: 892, fill: "var(--chart-2)" },
  { status: "declined", guests: 324, fill: "var(--chart-3)" },
  { status: "accepted", guests: 1247, fill: "var(--chart-4)" },
];

const guestTypesConfig = {
  guests: {
    label: "Guests",
  },
  staff: {
    label: "Staff",
    color: "var(--chart-4)",
  },
  accepted: {
    label: "Accepted",
    color: "var(--chart-1)",
  },
  invited: {
    label: "Invited",
    color: "var(--chart-2)",
  },
  declined: {
    label: "Declined",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

const GRID_SPACING = 3;

export const MainDashBoardContent = () => {
  return (
    <div className="border-r-sidebar-border border-r-2  p-2 px-4 space-y-4">
      <div className={`flex flex-col gap-${GRID_SPACING}`}>
        <MainDashboardHeader />
        <div className={`flex flex-col sm:flex-row gap-${GRID_SPACING}`}>
          <MainDashboardContentProfileCard />
          <div className={`sm:w-[57.5%] space-y-${GRID_SPACING}`}>
            <div className={` flex flex-row gap-${GRID_SPACING}`}>
              <MainDashboardContentChartCard
                className="border flex-1"
                title="Event Status Overview"
                data={eventStatusData}
                config={eventStatusConfig}
                maxDomain={50}
                dataKey="events"
              />
              <MainDashboardContentChartCard
                className="border flex-1"
                title="Guest Status Breakdown"
                data={guestTypesData}
                config={guestTypesConfig}
                maxDomain={1500}
                dataKey="guests"
              />
            </div>
            <MainDashBoardContentCollabCard />
          </div>
        </div>
      </div>
      <MainDashboardCalendar />
    </div>
  );
};
