import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WallColorPickerProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
  className?: string;
}

// Predefined color palette optimized for wall visibility in both light and dark modes
const WALL_COLORS = [
  {
    name: "Auto",
    value: "auto",
    color: "linear-gradient(45deg, #000 50%, #fff 50%)",
  },
  { name: "Black", value: "#000000", color: "#000000" },
  { name: "White", value: "#ffffff", color: "#ffffff" },
  { name: "Gray", value: "#6b7280", color: "#6b7280" },
  { name: "Red", value: "#ef4444", color: "#ef4444" },
  { name: "Blue", value: "#3b82f6", color: "#3b82f6" },
  { name: "Green", value: "#22c55e", color: "#22c55e" },
  { name: "Yellow", value: "#eab308", color: "#eab308" },
  { name: "Purple", value: "#a855f7", color: "#a855f7" },
  { name: "Orange", value: "#f97316", color: "#f97316" },
];

export const WallColorPicker: React.FC<WallColorPickerProps> = ({
  selectedColor,
  onColorChange,
  className,
}) => {
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-lg border bg-background/80 backdrop-blur-sm p-1 shadow-sm",
        className,
      )}
    >
      <div className="text-xs font-medium text-muted-foreground px-1 whitespace-nowrap">
        Wall Color
      </div>
      <div className="w-px h-6 bg-border mx-1" />
      <div className="flex items-center gap-1">
        {WALL_COLORS.map((colorOption) => (
          <Button
            key={colorOption.value}
            size="sm"
            variant="ghost"
            onClick={() => onColorChange(colorOption.value)}
            className={cn(
              "w-6 h-6 p-0 rounded-sm border-2 transition-all duration-200 hover:scale-110",
              selectedColor === colorOption.value
                ? "border-primary shadow-md scale-110"
                : "border-border/50 hover:border-border",
            )}
            title={colorOption.name}
          >
            <div
              className="w-full h-full rounded-xs"
              style={{
                background: colorOption.color,
                border:
                  colorOption.value === "#ffffff"
                    ? "1px solid #e5e7eb"
                    : "none",
              }}
            />
          </Button>
        ))}
      </div>
    </div>
  );
};
