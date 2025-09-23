import * as React from "react";
import { cn } from "@/lib/utils";

type Props = {
  left: React.ReactNode;
  right: React.ReactNode;
  laneWidthRem?: number; // width of middle lane
  className?: string;
};

export const PagePanels: React.FC<Props> = ({
  left,
  right,
  laneWidthRem = 6,
  className,
}) => {
  return (
    <div
      className={cn(
        `grid h-full min-h-0 gap-4 p-4
         grid-cols-1
         md:grid-cols-[1fr_var(--lane)_1fr]`,
        className,
      )}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      style={{ ["--lane" as any]: `${laneWidthRem}rem` }}
    >
      {/* Left panel */}
      <div className="order-1 md:order-none h-full min-h-0">{left}</div>

      <div className="relative hidden md:block">
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-border"
          aria-hidden
        />
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                     rounded-full border border-border bg-background px-3 py-1
                     text-3xl font-bold tracking-wider text-foreground shadow"
        >
          OR
        </span>
      </div>

      {/* Right panel */}
      <div className="order-3 md:order-none h-full min-h-0">{right}</div>
    </div>
  );
};
