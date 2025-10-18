import { TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Activity } from "lucide-react";
import type { AnalyticsData } from "../types";
import type { ChartConfig } from "@/components/ui/chart";

type StatusTabProps = {
  analytics: AnalyticsData;
  chartConfig: ChartConfig;
};

export const StatusTab = ({ analytics, chartConfig }: StatusTabProps) => {
  return (
    <TabsContent value="status" className="space-y-6 mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/*  Response Rates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              Response Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">
                  Overall Response Rate
                </span>
                <Badge variant="outline" className="font-bold">
                  {analytics.responseRate}%
                </Badge>
              </div>
              <Progress value={analytics.responseRate} className="h-3" />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Acceptance Rate</span>
                <Badge
                  variant="outline"
                  className="font-bold border-emerald-500 text-emerald-500"
                >
                  {analytics.acceptanceRate}%
                </Badge>
              </div>
              <Progress value={analytics.acceptanceRate} className="h-3" />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Email Completion</span>
                <Badge variant="outline" className="font-bold">
                  {analytics.emailCompletionRate}%
                </Badge>
              </div>
              <Progress value={analytics.emailCompletionRate} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Status Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Detailed Status Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(analytics.statusData).map(([status, count]) => (
                <div
                  key={status}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full border-2 border-background shadow-sm"
                      style={{
                        backgroundColor:
                          chartConfig[status as keyof typeof chartConfig]
                            ?.color || "hsl(var(--muted-foreground))",
                      }}
                    />
                    <span className="text-sm font-medium capitalize">
                      {status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-bold">
                      {count}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      ({Math.round((count / analytics.totalGuests) * 100)}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </TabsContent>
  );
};
