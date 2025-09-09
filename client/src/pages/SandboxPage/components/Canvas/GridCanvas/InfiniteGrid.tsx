import React from "react";
import { Layer, Line } from "react-konva";

interface InfiniteGridProps {
  stageWidth: number;
  stageHeight: number;
  stageScale: number;
  stageX: number;
  stageY: number;
  gridSize: number; // size of each grid square in pixels at scale 1
  theme: "light" | "dark";
}

export const InfiniteGrid: React.FC<InfiniteGridProps> = ({
  stageWidth,
  stageHeight,
  stageScale,
  stageX,
  stageY,
  gridSize,
  theme,
}) => {
  // Calculate the visible area in world coordinates
  const worldLeft = -stageX / stageScale;
  const worldTop = -stageY / stageScale;
  const worldRight = worldLeft + stageWidth / stageScale;
  const worldBottom = worldTop + stageHeight / stageScale;

  // Calculate grid line positions
  const startX = Math.floor(worldLeft / gridSize) * gridSize;
  const endX = Math.ceil(worldRight / gridSize) * gridSize;
  const startY = Math.floor(worldTop / gridSize) * gridSize;
  const endY = Math.ceil(worldBottom / gridSize) * gridSize;

  const lines = [];

  // Colors based on theme
  const majorColor = theme === "dark" ? "#374151" : "#d1d5db";
  const minorColor = theme === "dark" ? "#1f2937" : "#f3f4f6";

  // Major grid lines (every 5th line)
  const majorGridSize = gridSize * 5;

  // Vertical lines
  for (let x = startX; x <= endX; x += gridSize) {
    const isMajor = x % majorGridSize === 0;
    lines.push(
      <Line
        key={`v-${x}`}
        points={[x, startY, x, endY]}
        stroke={isMajor ? majorColor : minorColor}
        strokeWidth={isMajor ? 1.5 / stageScale : 0.5 / stageScale}
        listening={false}
        perfectDrawEnabled={false}
      />,
    );
  }

  // Horizontal lines
  for (let y = startY; y <= endY; y += gridSize) {
    const isMajor = y % majorGridSize === 0;
    lines.push(
      <Line
        key={`h-${y}`}
        points={[startX, y, endX, y]}
        stroke={isMajor ? majorColor : minorColor}
        strokeWidth={isMajor ? 1.5 / stageScale : 0.5 / stageScale}
        listening={false}
        perfectDrawEnabled={false}
      />,
    );
  }

  return (
    <Layer listening={false} perfectDrawEnabled={false}>
      {lines}
    </Layer>
  );
};
