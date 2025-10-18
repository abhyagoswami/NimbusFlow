import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { AreaChart, Area, CartesianGrid, XAxis, YAxis } from "recharts";
import { MapPin, Calendar } from "lucide-react";
import type { AnalyticsData, TableDistributionPoint } from "../types";

type SeatingTabProps = {
  analytics: AnalyticsData;
  tableDistributionData: TableDistributionPoint[];
  chartConfig: ChartConfig;
};

export const SeatingTab = ({
  analytics,
  tableDistributionData,
  chartConfig,
}: SeatingTabProps) => {
  return (
    <TabsContent value="seating" className="space-y-6 mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Table Assignment Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-500" />
              Seating Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-6 bg-gradient-to-br from-amber-500/10 to-transparent rounded-lg">
              <div className="text-4xl font-bold mb-2 text-amber-500">
                {analytics.seatingCompletionRate}%
              </div>
              <p className="text-sm text-muted-foreground">Seating Completed</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Seated Guests</span>
                <Badge variant="outline">
                  {analytics.assignedTables}/{analytics.totalGuests}
                </Badge>
              </div>
              <Progress
                value={analytics.seatingCompletionRate}
                className="h-3"
              />

              <Separator />

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Awaiting Assignment
                </span>
                <Badge variant="secondary">{analytics.unassignedTables}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table Distribution */}
        {tableDistributionData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-secondary" />
                Table Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <AreaChart
                  data={tableDistributionData}
                  margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(var(--border))"
                    opacity={0.3}
                  />
                  <XAxis
                    dataKey="table"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="guests"
                    stroke="var(--chart-1)"
                    fill="var(--chart-1)"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent nameKey="table" />}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        )}
      </div>
    </TabsContent>
  );
};
