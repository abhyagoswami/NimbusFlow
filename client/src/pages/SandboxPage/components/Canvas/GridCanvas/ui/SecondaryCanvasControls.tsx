import React from "react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

interface SecondaryCanvasControlsProps {
  className?: string;
  showAxisLines: boolean;
  onToggleAxisLines: (show: boolean) => void;
  showGridLines: boolean;
  onToggleGridLines: (show: boolean) => void;
  snapToGrid: boolean;
  onToggleSnapToGrid: (enabled: boolean) => void;
  onResetToDefaults?: () => void;
}

const SecondaryCanvasControls: React.FC<SecondaryCanvasControlsProps> = ({
  className,
  showAxisLines,
  onToggleAxisLines,
  showGridLines,
  onToggleGridLines,
  snapToGrid,
  onToggleSnapToGrid,
  onResetToDefaults,
}) => {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border bg-background/80 backdrop-blur-sm pl-2 py-0.5 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Checkbox
          id="show-grid-lines"
          checked={showGridLines}
          onCheckedChange={(checked) => onToggleGridLines(checked === true)}
          className="transition-all duration-200"
        />
        <Label
          htmlFor="show-grid-lines"
          className="text-sm font-medium cursor-pointer select-none transition-all duration-200 hover:text-foreground/80"
        >
          Show Grid Lines
        </Label>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="show-axis-lines"
          checked={showAxisLines}
          onCheckedChange={(checked) => onToggleAxisLines(checked === true)}
          className="transition-all duration-200"
        />
        <Label
          htmlFor="show-axis-lines"
          className="text-sm font-medium cursor-pointer select-none transition-all duration-200 hover:text-foreground/80"
        >
          Show Axis Lines
        </Label>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="snap-to-grid"
          checked={snapToGrid}
          onCheckedChange={(checked) => onToggleSnapToGrid(checked === true)}
          className="transition-all duration-200"
        />
        <Label
          htmlFor="snap-to-grid"
          className="text-sm font-medium cursor-pointer select-none transition-all duration-200 hover:text-foreground/80"
        >
          Snap to Grid
        </Label>
      </div>

      {onResetToDefaults && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onResetToDefaults}
          className="h-8 px-2 text-xs hover:text-foreground"
          title="Reset to defaults"
        >
          <RotateCcw className="h-3 w-3" />
        </Button>
      )}
    </div>
  );
};

export default SecondaryCanvasControls;
