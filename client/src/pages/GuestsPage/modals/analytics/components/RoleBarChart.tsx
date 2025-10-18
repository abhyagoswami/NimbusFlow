import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from "recharts";
import { Crown } from "lucide-react";
import type { RoleChartDataPoint } from "../types";

type RoleBarChartProps = {
  data: RoleChartDataPoint[];
  chartConfig: ChartConfig;
};

export const RoleBarChart = ({ data, chartConfig }: RoleBarChartProps) => {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-secondary/10 to-transparent rounded-full -translate-y-16 -translate-x-16" />
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Crown className="h-5 w-5 text-secondary" />
          Role Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
              opacity={0.3}
            />
            <XAxis
              dataKey="role"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <Bar
              dataKey="count"
              radius={[6, 6, 0, 0]}
              stroke="hsl(var(--border))"
              strokeWidth={1}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  className="hover:opacity-80 transition-opacity"
                />
              ))}
            </Bar>
            <ChartTooltip
              content={<ChartTooltipContent nameKey="role" />}
              cursor={{ fill: "hsl(var(--muted) / 0.3)" }}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
