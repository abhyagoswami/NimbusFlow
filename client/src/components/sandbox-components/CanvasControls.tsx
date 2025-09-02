import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ZoomInIcon, ZoomOutIcon, RotateCcwIcon } from "lucide-react";

type Props = {
  className?: string;
  mode: "select" | "pan" | "wall";
  onTogglePan: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onDelete: () => void;
  zoomPercent: number;
};

export default function CanvasControls({
  className,
  onZoomIn,
  onZoomOut,
  onDelete,
  zoomPercent,
}: Props) {
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-md bg-background/70 backdrop-blur px-2 py-1 border shadow",
        className,
      )}
    >
      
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
      <Button size="icon" variant="outline" onClick={onZoomIn} title="Zoom in">
        <ZoomInIcon className="size-4" />
      </Button>
      <Button
        size="icon"
        variant="outline"
        onClick={onDelete}
        title="Reset Canvas"
      >
        <RotateCcwIcon className="size-4" />
      </Button>
    </div>
  );
}
