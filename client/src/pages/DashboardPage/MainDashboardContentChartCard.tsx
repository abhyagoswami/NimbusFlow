"use client";

import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import * as Typography from "@/components/ui/typography";

export const description = "A radial chart showing event status distribution";

type ChartDataItem<T extends string = string> = {
  status: string;
  fill: string;
} & Record<T, number>;

interface MainDashboardContentChartCardProps<T extends string = string> {
  className?: string;
  title?: string;
  data: ChartDataItem<T>[];
  config: ChartConfig;
  maxDomain: number;
  dataKey: T;
}

export function MainDashboardContentChartCard<T extends string = string>({
  className,
  title = "Event Status Overview",
  data,
  config,
  maxDomain,
  dataKey,
}: MainDashboardContentChartCardProps<T>) {
  const [isLegendOpen, setIsLegendOpen] = useState(false);

  return (
    <Card
      className={cn(
        "flex flex-col gap-0 bg-gradient-to-br from-primary/60 via-secondary/40 to-accent/50 dark:from-primary/30 dark:via-secondary/25 dark:to-accent/20 border-0 shadow-lg",
        className,
      )}
    >
      <CardContent className="flex-1 -m-4">
        <ChartContainer
          config={config}
          className="mx-auto aspect-square max-h-[120px] sm:max-h-[150px] lg:max-h-[180px]"
        >
          <RadialBarChart data={data} innerRadius="20%" outerRadius="80%">
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel nameKey="status" />}
            />
            <RadialBar dataKey={dataKey} background />
            <PolarAngleAxis
              type="number"
              domain={[0, maxDomain]}
              tick={false}
            />
          </RadialBarChart>
        </ChartContainer>
      </CardContent>

      {/* Desktop Legend - Always visible on larger screens */}
      <CardFooter className="hidden md:flex flex-col text-sm">
        <div className="text-center mb-2">
          <Typography.H3 className="text-sm font-semibold text-foreground mb-1">
            {title}
          </Typography.H3>
        </div>
        <div className="space-y-1 w-full">
          {data.map((item) => (
            <div
              key={item.status}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="text-[10px] lg:text-xs dark:text-muted-foreground capitalize">
                  {item.status}
                </span>
              </div>
              <span className="text-[10px] lg:text-xs font-medium">
                {item[dataKey]}
              </span>
            </div>
          ))}
        </div>
      </CardFooter>

      {/* Mobile Legend - Collapsible on small screens */}
      <CardFooter className="md:hidden">
        <div className="w-full">
          <div className="text-center mb-3">
            <Typography.H3 className="text-sm font-semibold text-foreground mb-1">
              {title}
            </Typography.H3>
          </div>
          <Collapsible
            open={isLegendOpen}
            onOpenChange={setIsLegendOpen}
            className="w-full"
          >
            <CollapsibleTrigger className="flex items-center justify-between w-full p-2 text-xs text-muted-foreground hover:text-foreground transition-colors border rounded-md">
              <span>
                View Details (
                {data.reduce((sum, item) => sum + item[dataKey], 0)} total)
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  isLegendOpen && "rotate-180",
                )}
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-2">
              {data.map((item) => (
                <div
                  key={item.status}
                  className="flex items-center gap-3 text-start"
                >
                  <div
                    className="h-3 w-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.fill }}
                  />
                  <span className="text-sm text-muted-foreground capitalize flex-1">
                    {item.status}
                  </span>
                  <span className="text-sm font-medium">{item[dataKey]}</span>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        </div>
      </CardFooter>
    </Card>
  );
}
