import React from "react";
import { Layer, Line, Text } from "react-konva";

interface InfiniteGridProps {
  stageWidth: number;
  stageHeight: number;
  stageScale: number;
  stageX: number;
  stageY: number;
  gridSize: number; // size of each grid square in pixels at scale 1
  theme: "light" | "dark";
  showAxisLines: boolean;
  showGridLines: boolean;
}

export const InfiniteGrid: React.FC<InfiniteGridProps> = ({
  stageWidth,
  stageHeight,
  stageScale,
  stageX,
  stageY,
  gridSize,
  theme,
  showAxisLines,
  showGridLines,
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
  const axisColor = theme === "dark" ? "#6b7280" : "#9ca3af"; // Subtle but visible axis color
  const textColor = theme === "dark" ? "#9ca3af" : "#6b7280"; // Subtle text color

  // Major grid lines (every 5th line)
  const majorGridSize = gridSize * 5;

  if (showGridLines) {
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
  }

  // Add axis lines and numbers (only if showAxisLines is true)
  const axisLines = [];
  const axisNumbers = [];

  if (showAxisLines) {
    // Y-axis (vertical line at x = 0)
    if (worldLeft <= 0 && worldRight >= 0) {
      axisLines.push(
        <Line
          key="y-axis"
          points={[0, startY, 0, endY]}
          stroke={axisColor}
          strokeWidth={2 / stageScale}
          listening={false}
          perfectDrawEnabled={false}
        />,
      );
    }

    // X-axis (horizontal line at y = 0)
    if (worldTop <= 0 && worldBottom >= 0) {
      axisLines.push(
        <Line
          key="x-axis"
          points={[startX, 0, endX, 0]}
          stroke={axisColor}
          strokeWidth={2 / stageScale}
          listening={false}
          perfectDrawEnabled={false}
        />,
      );
    }

    // Add axis numbers
    const fontSize = 12 / stageScale;
    const labelSpacing = majorGridSize; // Show numbers every major grid line

    // X-axis numbers (horizontal)
    let xAxisY;
    if (worldTop <= 0 && worldBottom >= 0) {
      // X-axis is visible, place numbers offset below the axis for better visibility
      xAxisY = 15 / stageScale;
    } else if (worldTop > 0) {
      // Scrolled up (axis is below viewport), place numbers at top edge
      xAxisY = worldTop + 20 / stageScale;
    } else {
      // Scrolled down (axis is above viewport), place numbers at bottom edge
      xAxisY = worldBottom - 20 / stageScale;
    }

    for (
      let x = Math.floor(startX / labelSpacing) * labelSpacing;
      x <= endX;
      x += labelSpacing
    ) {
      if (x === 0) continue; // Skip origin
      const gridUnits = Math.round(x / gridSize);
      axisNumbers.push(
        <Text
          key={`x-label-${x}`}
          x={x}
          y={xAxisY}
          text={gridUnits.toString()}
          fontSize={fontSize}
          fill={textColor}
          align="center"
          verticalAlign="middle"
          offsetX={fontSize * 0.5}
          offsetY={fontSize * 0.5}
          listening={false}
          perfectDrawEnabled={false}
        />,
      );
    }

    // Y-axis numbers (vertical)
    let yAxisX;
    if (worldLeft <= 0 && worldRight >= 0) {
      // Y-axis is visible, place numbers offset to the right of axis for better visibility
      yAxisX = 15 / stageScale;
    } else if (worldLeft > 0) {
      // Scrolled right (axis is to the left of viewport), place numbers at left edge
      yAxisX = worldLeft + 20 / stageScale;
    } else {
      // Scrolled left (axis is to the right of viewport), place numbers at right edge
      yAxisX = worldRight - 20 / stageScale;
    }

    for (
      let y = Math.floor(startY / labelSpacing) * labelSpacing;
      y <= endY;
      y += labelSpacing
    ) {
      if (y === 0) continue; // Skip origin
      const gridUnits = Math.round(-y / gridSize); // Negative because Y is flipped in screen coordinates
      axisNumbers.push(
        <Text
          key={`y-label-${y}`}
          x={yAxisX}
          y={y}
          text={gridUnits.toString()}
          fontSize={fontSize}
          fill={textColor}
          align="center"
          verticalAlign="middle"
          offsetX={fontSize * 0.5}
          offsetY={fontSize * 0.5}
          listening={false}
          perfectDrawEnabled={false}
        />,
      );
    }

    // Origin label (0,0)
    if (
      worldLeft <= 0 &&
      worldRight >= 0 &&
      worldTop <= 0 &&
      worldBottom >= 0
    ) {
      axisNumbers.push(
        <Text
          key="origin"
          x={-fontSize * 1.2}
          y={-fontSize * 0.5}
          text="0"
          fontSize={fontSize}
          fill={textColor}
          align="center"
          verticalAlign="middle"
          listening={false}
          perfectDrawEnabled={false}
        />,
      );
    }
  } // End of showAxisLines conditional

  return (
    <Layer listening={false} perfectDrawEnabled={false}>
      {lines}
      {axisLines}
      {axisNumbers}
    </Layer>
  );
};
