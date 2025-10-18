import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { PieChart, Pie, Cell } from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";
import type { ChartDataPoint } from "../types";

type StatusPieChartProps = {
  data: ChartDataPoint[];
  chartConfig: ChartConfig;
};

export const StatusPieChart = ({ data, chartConfig }: StatusPieChartProps) => {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-full -translate-y-16 translate-x-16" />
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <PieChartIcon className="h-5 w-5 text-primary" />
          Guest Status Distribution
        </CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <ChartContainer
          config={chartConfig}
          className="h-[280px] w-full max-w-[280px]"
        >
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius="75%"
              dataKey="value"
              nameKey="name"
              stroke="hsl(var(--background))"
              strokeWidth={2}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                />
              ))}
            </Pie>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="name" />}
              cursor={false}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
