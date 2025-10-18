import { TabsContent } from "@/components/ui/tabs";
import { StatusPieChart } from "../components/StatusPieChart";
import { RoleBarChart } from "../components/RoleBarChart";
import type { ChartDataPoint, RoleChartDataPoint } from "../types";
import type { ChartConfig } from "@/components/ui/chart";

type OverviewTabProps = {
  statusChartData: ChartDataPoint[];
  roleChartData: RoleChartDataPoint[];
  chartConfig: ChartConfig;
};

export const OverviewTab = ({
  statusChartData,
  roleChartData,
  chartConfig,
}: OverviewTabProps) => {
  return (
    <TabsContent value="overview" className="space-y-6 mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <StatusPieChart data={statusChartData} chartConfig={chartConfig} />

        {/* Role Distribution */}
        <RoleBarChart data={roleChartData} chartConfig={chartConfig} />
      </div>
    </TabsContent>
  );
};
