import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { RadialBarChart, RadialBar, Legend } from "recharts";
import { Activity } from "lucide-react";
import type { CompletionMetric } from "../types";

type CompletionMetricsChartProps = {
  data: CompletionMetric[];
  chartConfig: ChartConfig;
};

export const CompletionMetricsChart = ({
  data,
  chartConfig,
}: CompletionMetricsChartProps) => {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-secondary/20 to-transparent rounded-full -translate-y-12 translate-x-12" />
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Activity className="h-5 w-5 text-secondary" />
          Completion Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <ChartContainer
          config={chartConfig}
          className="h-[280px] w-full max-w-[280px]"
        >
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="20%"
            outerRadius="80%"
            barSize={15}
            data={data}
            startAngle={90}
            endAngle={-270}
          >
            <RadialBar
              dataKey="value"
              cornerRadius={10}
              fill="var(--chart-2)"
            />
            <Legend
              iconSize={12}
              wrapperStyle={{
                paddingTop: "20px",
                fontSize: "12px",
              }}
            />
            <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
