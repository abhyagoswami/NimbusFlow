import { TABLE_TYPES } from "@/data/tableTypes";
import type { FloorPlanData } from "@/types/Konva";
import React, { memo, useMemo } from "react";
import { Circle, Group, Layer, Line, Rect, Stage, Text } from "react-konva";

interface FloorplanPreviewProps {
  floorplandata: FloorPlanData;
  width?: number;
  height?: number;
  className?: string;
}

export const FloorplanPreview: React.FC<FloorplanPreviewProps> = memo(
  ({ floorplandata, width = 320, height = 192, className = "" }) => {
    const noData = useMemo(() => {
      if (!Object.keys(floorplandata).length) return true;
      return (
        !floorplandata.walls.length &&
        !floorplandata.tables.length &&
        !floorplandata.customTables.length
      );
    }, [floorplandata]);

    const { scale } = useMemo(() => {
      if (noData) {
        return {
          scale: 1,
        };
      }

      const { walls, tables } = floorplandata;

      let minX = Infinity,
        maxX = -Infinity;
      let minY = Infinity,
        maxY = -Infinity;

      // Include wall bounds
      walls.forEach((wall) => {
        minX = Math.min(minX, wall.start.x, wall.end.x);
        maxX = Math.max(maxX, wall.start.x, wall.end.x);
        minY = Math.min(minY, wall.start.y, wall.end.y);
        maxY = Math.max(maxY, wall.start.y, wall.end.y);
      });

      // Include table bounds
      tables.forEach((table) => {
        const tableType =
          TABLE_TYPES.find((tt) => tt.id === table.typeId) ||
          floorplandata.customTables?.find((ct) => ct.id === table.typeId);

        if (tableType) {
          const w = table.customWidth ?? tableType.width;
          const h = table.customHeight ?? tableType.height;
          const halfW = w / 2;
          const halfH = h / 2;

          minX = Math.min(minX, table.x - halfW);
          maxX = Math.max(maxX, table.x + halfW);
          minY = Math.min(minY, table.y - halfH);
          maxY = Math.max(maxY, table.y + halfH);
        }
      });

      // Add padding
      const padding = 50;
      if (minX !== Infinity) {
        minX -= padding;
        maxX += padding;
        minY -= padding;
        maxY += padding;
      } else {
        // Fallback for empty content
        minX = -200;
        maxX = 200;
        minY = -100;
        maxY = 100;
      }

      const contentWidth = maxX - minX;
      const contentHeight = maxY - minY;

      // Calculate scale to fit content in preview
      const scaleX = width / contentWidth;
      const scaleY = height / contentHeight;
      const scale = Math.min(scaleX, scaleY, 2); // Cap at 2x to avoid overly large previews

      return {
        scale,
      };
    }, [floorplandata, width, height, noData]);

    if (noData) {
      return (
        <div
          className={`bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden ${className}`}
        >
          <Stage width={width} height={height}></Stage>
        </div>
      );
    }

    // Follow the same centering logic as the main canvas
    // The main canvas centers by placing the origin (0,0) at the center of the stage
    const stageX = width / 2;
    const stageY = height / 2;

    return (
      <div
        className={`bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden ${className}`}
      >
        <Stage width={width} height={height}>
          <Layer scaleX={scale} scaleY={scale} x={stageX} y={stageY}>
            {floorplandata.walls.map((wall) => (
              <Line
                key={wall.id}
                points={[wall.start.x, wall.start.y, wall.end.x, wall.end.y]}
                stroke="white"
                strokeWidth={3}
                lineCap="round"
                lineJoin="round"
              />
            ))}
            {floorplandata.tables.map((table) => {
              const tableType =
                TABLE_TYPES.find((tt) => tt.id === table.typeId) ||
                floorplandata.customTables?.find(
                  (ct) => ct.id === table.typeId,
                );

              if (!tableType) return null;

              const w = table.customWidth ?? tableType.width;
              const h = table.customHeight ?? tableType.height;
              const isRound = tableType.kind === "round";

              const labelText =
                tableType.label ??
                (tableType.capacity > 0 ? String(tableType.capacity) : "");

              return (
                <Group
                  key={table.id}
                  x={table.x}
                  y={table.y}
                  rotation={table.rotation}
                >
                  {isRound ? (
                    <Circle
                      radius={Math.max(w, h) / 2}
                      fill={tableType.fill ?? "#fff"}
                      stroke={tableType.stroke ?? "#374151"}
                      strokeWidth={1}
                    />
                  ) : (
                    <Rect
                      x={-w / 2}
                      y={-h / 2}
                      width={w}
                      height={h}
                      cornerRadius={4}
                      fill={tableType.fill ?? "#fff"}
                      stroke={tableType.stroke ?? "#374151"}
                      strokeWidth={1}
                    />
                  )}

                  {labelText && (
                    <Text
                      x={0}
                      y={0}
                      text={labelText}
                      fontSize={Math.max(8, Math.min(w, h) * 0.2)}
                      fontStyle="bold"
                      fill="#374151"
                      offsetX={labelText.length * 3} // Rough centering
                      offsetY={4}
                    />
                  )}
                </Group>
              );
            })}
          </Layer>
        </Stage>
      </div>
    );
  },
);

FloorplanPreview.displayName = "FloorplanPreview";
