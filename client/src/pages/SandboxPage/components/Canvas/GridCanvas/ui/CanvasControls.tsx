import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  ZoomInIcon,
  ZoomOutIcon,
  RotateCcwIcon,
  ImagePlus,
  ImageOff,
  MousePointer2,
  Minus,
  Eraser,
  Square,
  Image,
  Type,
} from "lucide-react";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import { WallColorPicker } from "../overlays/WallColorPicker";

type CanvasControlsProps = {
  className?: string;

  // tool selection
  tool: Tool;
  onToolChange: (tool: Tool) => void;

  // zoom / reset
  zoomPercent: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onDelete: () => void;

  resetScreen: () => void;

  // images
  onAddImage: () => void;
  canToggleImages: boolean;
  showImages: boolean;
  onToggleImages: () => void;

  // wall color
  wallColor?: string;
  onWallColorChange?: (color: string) => void;
};

export default function CanvasControls({
  className,
  tool,
  onToolChange,
  zoomPercent,
  onZoomIn,
  onZoomOut,
  onDelete,
  resetScreen,
  onAddImage,
  canToggleImages,
  showImages,
  onToggleImages,
  wallColor = "auto",
  onWallColorChange,
}: CanvasControlsProps) {
  return (
    <div className={cn("flex flex-col items-end gap-2", className)}>
      {/* Main Controls Row */}
      <div className="flex items-center gap-2">
        {/* Main Tools Group */}
        <div className="flex items-center gap-1 rounded-lg border bg-background/80 backdrop-blur-sm p-1 shadow-sm">
          <Button
            size="icon"
            variant={tool === "select" ? "default" : "ghost"}
            onClick={() => onToolChange("select")}
            title="Select tool (Grab/Move objects)"
            className={cn(
              "transition-all duration-200 hover:scale-105",
              tool === "select" && "shadow-lg",
            )}
          >
            <MousePointer2 className="size-4" />
          </Button>
          <Button
            size="icon"
            variant={tool === "wall" ? "default" : "ghost"}
            onClick={() => onToolChange("wall")}
            title="Wall tool (Draw walls)"
            className={cn(
              "transition-all duration-200 hover:scale-105",
              tool === "wall" && "shadow-lg",
            )}
          >
            <Minus className="size-4" />
          </Button>
          <Button
            size="icon"
            variant={tool === "table" ? "default" : "ghost"}
            onClick={() => onToolChange("table")}
            title="Table placement tool"
            className={cn(
              "transition-all duration-200 hover:scale-105",
              tool === "table" && "shadow-lg",
            )}
          >
            <Square className="size-4" />
          </Button>
          <Button
            size="icon"
            variant={tool === "image" ? "default" : "ghost"}
            onClick={() => onToolChange("image")}
            title="Image tool (Move/Resize images)"
            className={cn(
              "transition-all duration-200 hover:scale-105",
              tool === "image" && "shadow-lg",
            )}
          >
            <Image className="size-4" />
          </Button>
          <Button
            size="icon"
            variant={tool === "text" ? "default" : "ghost"}
            onClick={() => onToolChange("text")}
            title="Text tool (Add/Edit text)"
            className={cn(
              "transition-all duration-200 hover:scale-105",
              tool === "text" && "shadow-lg",
            )}
          >
            <Type className="size-4" />
          </Button>
          <Button
            size="icon"
            variant={tool === "erase" ? "default" : "ghost"}
            onClick={() => onToolChange("erase")}
            title="Erase tool (Delete objects)"
            className={cn(
              "transition-all duration-200 hover:scale-105",
              tool === "erase" && "shadow-lg",
            )}
          >
            <Eraser className="size-4" />
          </Button>
        </div>

        {/* View Controls Group */}
        <div className="flex items-center gap-1 rounded-lg border bg-background/80 backdrop-blur-sm p-1 shadow-sm">
          <Button
            size="icon"
            variant="ghost"
            onClick={onZoomOut}
            title="Zoom out"
            className="transition-all duration-200 hover:scale-105"
          >
            <ZoomOutIcon className="size-4" />
          </Button>
          <div className="w-12 text-center text-xs tabular-nums px-2 py-1 rounded bg-muted/50">
            {zoomPercent}%
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={onZoomIn}
            title="Zoom in"
            className="transition-all duration-200 hover:scale-105"
          >
            <ZoomInIcon className="size-4" />
          </Button>
          <div className="w-px h-6 bg-border mx-1" />
          <Button
            size="icon"
            variant="ghost"
            onClick={resetScreen}
            title="Reset view"
            className="transition-all duration-200 hover:scale-105"
          >
            <RotateCcwIcon className="size-4" />
          </Button>
        </div>
      </div>

      {/* Secondary Controls Row */}
      <div className="flex items-center gap-2">
        {/* Wall Color Picker - Show when wall tool is selected */}
        {onWallColorChange && (
          <WallColorPicker
            selectedColor={wallColor}
            onColorChange={onWallColorChange}
          />
        )}

        {/* Image Controls Group */}
        <div className="flex items-center gap-1 rounded-lg border bg-background/80 backdrop-blur-sm p-1 shadow-sm">
          <Button
            size="icon"
            variant="ghost"
            onClick={onAddImage}
            title="Add image"
            className="transition-all duration-200 hover:scale-105"
          >
            <ImagePlus className="size-4" />
          </Button>
          {canToggleImages && (
            <Button
              size="icon"
              variant={showImages ? "default" : "ghost"}
              onClick={onToggleImages}
              title={showImages ? "Hide images" : "Show images"}
              className="transition-all duration-200 hover:scale-105"
            >
              <ImageOff className="size-4" />
            </Button>
          )}
          <div className="w-px h-6 bg-border mx-1" />
          <Button
            size="icon"
            variant="ghost"
            onClick={onDelete}
            title="Delete last wall / cancel draw"
            className="transition-all duration-200 hover:scale-105"
          >
            <RotateCcwIcon className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
