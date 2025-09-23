import React from "react";
import { Layer, Line, Label, Text, Tag, Circle } from "react-konva";
import { midpoint, unitNormal } from "@/pages/SandboxPage/utils/geom";
import type { Tool } from "@/pages/SandboxPage/types/Tool";

export type Wall = { id: string; start: Point; end: Point };
export type Point = { x: number; y: number };

export type AnchorPoint = {
  id: string;
  x: number;
  y: number;
  wallId: string;
  end: "start" | "end";
};

interface WallsLayerProps {
  walls: Wall[];
  draftWall?: { start: Point; end: Point } | null;
  hoverAnchor?: AnchorPoint | null;
  editingWallId?: string | null;
  gridSize: number;
  stageScale: number;
  theme: "light" | "dark";
  tool: Tool;
  drawingMode?: "click" | "drag" | "detecting";
  isDragging?: boolean;
  onWallDoubleClick?: (wall: Wall) => void;
  onWallErase?: (wallId: string) => void;
  wallColor?: string; // Selected wall color
}

type WallLike = Wall | { start: Point; end: Point };

export const WallsLayer: React.FC<WallsLayerProps> = ({
  walls,
  draftWall,
  hoverAnchor,
  gridSize,
  stageScale,
  theme,
  tool,
  drawingMode,
  isDragging,
  onWallErase,
  wallColor = "auto",
}) => {
  const ui = 1 / stageScale;

  // Default theme-based stroke color for UI elements
  const strokeColor = theme === "dark" ? "#fff" : "#000";

  // Get the wall stroke color based on user selection or theme
  const getWallStrokeColor = (wall?: WallLike): string => {
    // If wall has its own color, use it
    if (
      wall &&
      "color" in wall &&
      wall.color &&
      typeof wall.color === "string" &&
      wall.color !== "auto"
    ) {
      return wall.color;
    }

    // If user has selected a specific color (not auto), use it
    if (wallColor && wallColor !== "auto") {
      return wallColor;
    }

    // Default to theme-based color
    return strokeColor;
  };

  // Different colors for different drawing modes
  const getDraftStroke = () => {
    if (drawingMode === "drag" || isDragging) {
      return theme === "dark"
        ? "rgba(34, 197, 94, 0.8)"
        : "rgba(34, 197, 94, 0.8)"; // Green for drag
    }
    if (drawingMode === "click") {
      return theme === "dark"
        ? "rgba(59, 130, 246, 0.8)"
        : "rgba(59, 130, 246, 0.8)"; // Blue for click
    }
    return theme === "dark" ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)"; // Default gray
  };

  const draftStroke = getDraftStroke();

  const renderWall = (wall: WallLike, isDraft = false) => {
    const gridUnits =
      Math.hypot(wall.end.x - wall.start.x, wall.end.y - wall.start.y) /
      gridSize;
    const mid = midpoint(wall.start, wall.end);
    const n = unitNormal(wall.start, wall.end);
    const offset = 8 * ui;
    const labelPos = {
      x: mid.x + n.x * offset,
      y: mid.y + n.y * offset,
    };

    return (
      <React.Fragment
        key={isDraft ? "draft" : "id" in wall ? wall.id : "unknown"}
      >
        {/* Invisible wider hit area for erasing (only when in erase mode) */}
        {tool === "erase" && !isDraft && "id" in wall && (
          <Line
            points={[wall.start.x, wall.start.y, wall.end.x, wall.end.y]}
            stroke="transparent"
            strokeWidth={16} // Much wider hit area
            lineCap="round"
            lineJoin="round"
            listening={true}
            name="canvas-erasable-object"
            onClick={(e) => {
              e.cancelBubble = true;
              if (onWallErase) onWallErase(wall.id);
            }}
            onTap={(e) => {
              e.cancelBubble = true;
              if (onWallErase) onWallErase(wall.id);
            }}
          />
        )}

        {/* Visible wall line */}
        <Line
          points={[wall.start.x, wall.start.y, wall.end.x, wall.end.y]}
          stroke={
            isDraft
              ? draftStroke
              : tool === "erase"
                ? "#ff4444"
                : getWallStrokeColor(wall)
          }
          strokeWidth={tool === "erase" && !isDraft ? 3 : 2}
          dash={isDraft ? [10, 5] : undefined}
          lineCap="round"
          lineJoin="round"
          listening={!isDraft && "id" in wall && tool !== "erase"}
          name={
            tool === "erase" && !isDraft ? "canvas-erasable-object" : undefined
          }
          onClick={(e) => {
            if (!isDraft && "id" in wall && tool === "erase" && onWallErase) {
              e.cancelBubble = true;
              onWallErase(wall.id);
            }
          }}
          onTap={(e) => {
            if (!isDraft && "id" in wall && tool === "erase" && onWallErase) {
              e.cancelBubble = true;
              onWallErase(wall.id);
            }
          }}
        />

        {/* Show unit labels only while drawing (draft mode) */}
        {isDraft && (
          <Label x={labelPos.x} y={labelPos.y} listening={false}>
            <Tag
              fill="rgba(0,0,0,0.65)"
              stroke="white"
              strokeWidth={1 * ui}
              cornerRadius={4 * ui}
            />
            <Text
              text={`${gridUnits.toFixed(1)} units`}
              fontSize={14 * ui}
              padding={4 * ui}
              fill="white"
            />
          </Label>
        )}
      </React.Fragment>
    );
  };

  return (
    <Layer>
      {/* Existing walls */}
      {walls.map((wall) => renderWall(wall))}

      {/* Draft wall preview */}
      {draftWall && renderWall(draftWall, true)}

      {/* Hover anchor circle */}
      {hoverAnchor && (
        <Circle
          x={hoverAnchor.x}
          y={hoverAnchor.y}
          radius={6 / stageScale}
          stroke={strokeColor}
          strokeWidth={2 / stageScale}
          fill={theme === "dark" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"}
          listening={false}
        />
      )}
    </Layer>
  );
};
