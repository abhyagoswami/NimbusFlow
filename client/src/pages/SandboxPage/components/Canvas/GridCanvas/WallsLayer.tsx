import React from "react";
import { Layer, Line, Label, Text, Tag, Circle } from "react-konva";
import { midpoint, unitNormal } from "@/pages/SandboxPage/utils/geom";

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
  onWallDoubleClick?: (wall: Wall) => void;
}

type WallLike = Wall | { start: Point; end: Point };

export const WallsLayer: React.FC<WallsLayerProps> = ({
  walls,
  draftWall,
  hoverAnchor,
  editingWallId,
  gridSize,
  stageScale,
  theme,
  onWallDoubleClick,
}) => {
  const ui = 1 / stageScale;
  const strokeColor = theme === "dark" ? "#fff" : "#000";
  const draftStroke =
    theme === "dark" ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)";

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
        <Line
          points={[wall.start.x, wall.start.y, wall.end.x, wall.end.y]}
          stroke={isDraft ? draftStroke : strokeColor}
          strokeWidth={2}
          dash={isDraft ? [10, 5] : undefined}
          lineCap="round"
          lineJoin="round"
        />
        {!isDraft && "id" in wall && editingWallId !== wall.id && (
          <Label
            name="wall-label"
            x={labelPos.x}
            y={labelPos.y}
            listening
            onMouseDown={(e) => (e.cancelBubble = true)}
            onClick={(e) => (e.cancelBubble = true)}
            onTap={(e) => (e.cancelBubble = true)}
            onDblClick={(e) => {
              e.cancelBubble = true;
              if ("id" in wall) {
                onWallDoubleClick?.(wall);
              }
            }}
          >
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
