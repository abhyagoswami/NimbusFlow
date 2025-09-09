import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  ZoomInIcon,
  ZoomOutIcon,
  RotateCcwIcon,
  ImagePlus,
  ImageOff,
} from "lucide-react";

type CanvasControlsProps = {
  className?: string;

  // zoom / reset
  zoomPercent: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onDelete: () => void;

  resetScreen: () => void;

  // floorplan
  onAddFloorplan: () => void;
  canToggleFloorplan: boolean;
  showFloorplan: boolean;
  onToggleFloorplan: () => void;
};

export default function CanvasControls({
  className,
  zoomPercent,
  onZoomIn,
  onZoomOut,
  onDelete,
  resetScreen,
  onAddFloorplan,
  canToggleFloorplan,
  showFloorplan,
  onToggleFloorplan,
}: CanvasControlsProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl bg-card text-card-foreground border shadow-sm px-3 py-2",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={resetScreen}>
          Reset
        </Button>
      </div>

      <div className="mx-2 h-5 w-px bg-border" />

      <div className="flex items-center gap-1">
        <Button
          size="icon"
          variant="outline"
          onClick={onAddFloorplan}
          title="Add floorplan"
        >
          <ImagePlus className="size-4" />
        </Button>
        {canToggleFloorplan && (
          <Button
            size="icon"
            variant="outline"
            onClick={onToggleFloorplan}
            title={showFloorplan ? "Hide floorplan" : "Show floorplan"}
          >
            <ImageOff className="size-4" />
          </Button>
        )}
      </div>

      <div className="mx-2 h-5 w-px bg-border" />

      <div className="flex items-center gap-1">
        <Button
          size="icon"
          variant="outline"
          onClick={onZoomOut}
          title="Zoom out"
        >
          <ZoomOutIcon className="size-4" />
        </Button>
        <div className="w-12 text-center text-xs tabular-nums">
          {zoomPercent}%
        </div>
        <Button
          size="icon"
          variant="outline"
          onClick={onZoomIn}
          title="Zoom in"
        >
          <ZoomInIcon className="size-4" />
        </Button>
        <Button
          size="icon"
          variant="outline"
          onClick={onDelete}
          title="Delete last wall / cancel draw"
        >
          <RotateCcwIcon className="size-4" />
        </Button>
      </div>
    </div>
  );
}
