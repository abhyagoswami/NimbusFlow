import * as React from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { Mode } from "@/types/Mode";
import { motion } from "framer-motion";

type TabValue = "design" | "assign";

type ModeTabsProps = {
  mode: Mode;
  onModeChange: (m: Mode) => void;
  className?: string;
};

const toTabValue = (m: Mode): TabValue =>
  m === "design" ? "design" : "assign";
const fromTabValue = (v: string): Mode =>
  v === "design" ? "design" : "assign";

export const ModeTab: React.FC<ModeTabsProps> = ({
  mode,
  onModeChange,
  className,
}) => (
  <div className={cn("min-w-0", className)}>
    <Tabs
      value={toTabValue(mode)}
      onValueChange={(v) => onModeChange(fromTabValue(v))}
      className="w-full"
    >
      <TabsList className="relative grid w-full grid-cols-2 rounded-md bg-muted p-1">
        <TabsTrigger
          value="design"
          className={cn(
            "relative w-full rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            "text-muted-foreground",
            "data-[state=active]:text-white",
            "dark:data-[state=active]:text-black",
          )}
        >
          {mode === "design" && (
            <motion.span
              layoutId="mode-pill"
              className="absolute inset-0 rounded-md bg-primary shadow-sm"
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 40,
                mass: 0.7,
              }}
            />
          )}
          <span className="relative z-10">Design</span>
        </TabsTrigger>

        <TabsTrigger
          value="assign"
          className={cn(
            "relative w-full rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            "text-muted-foreground",
            "data-[state=active]:text-white",
            "dark:data-[state=active]:text-black",
          )}
        >
          {mode === "assign" && (
            <motion.span
              layoutId="mode-pill"
              className="absolute inset-0 rounded-md bg-primary shadow-sm"
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 40,
                mass: 0.7,
              }}
            />
          )}
          <span className="relative z-10">Assign</span>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  </div>
);
