import * as React from "react";
import { cn } from "@/lib/utils";

type Props = {
  label?: string;
  className?: string;
  orientation?: "horizontal" | "vertical";
  labelClassName?: string;
};

const LABEL_BASE =
  "rounded-full border border-border bg-background font-bold tracking-wider text-foreground shadow px-3 py-1 text-base lg:px-6 lg:py-3 lg:text-xl";

export const DividerWithOr: React.FC<Props> = ({
  label = "OR",
  className,
  orientation = "horizontal",
  labelClassName,
}) => {
  if (orientation === "vertical") {
    return (
      <div className={cn("relative h-full w-full", className)}>
        <div
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-border"
          aria-hidden
        />
        <span
          className={cn(
            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
            LABEL_BASE,
            labelClassName,
          )}
        >
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("my-4", className)}>
      <div className="relative">
        <div className="h-px w-full bg-border" />
        <span
          className={cn(
            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
            LABEL_BASE,
            labelClassName,
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
};
