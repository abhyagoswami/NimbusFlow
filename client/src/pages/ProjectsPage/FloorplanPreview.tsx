import React, { useMemo, memo, useState, useEffect } from "react";
import {
  Stage,
  Layer,
  Line,
  Circle,
  Rect,
  Group,
  Text,
  Image as KonvaImage,
} from "react-konva";
import type { FloorPlanData } from "@/types/Konva";
import { TABLE_TYPES } from "@/data/tableTypes";

interface FloorplanPreviewProps {
  floorplandata: FloorPlanData;
  width?: number;
  height?: number;
  className?: string;
}

export const FloorplanPreview: React.FC<FloorplanPreviewProps> = memo(
  ({ floorplandata, width = 320, height = 192, className = "" }) => {
    // State for loaded images
    const [loadedImages, setLoadedImages] = useState<
      Map<string, HTMLImageElement>
    >(new Map());

    // Load images when floorplandata changes
    useEffect(() => {
      const loadImages = async () => {
        if (!floorplandata.images?.length) {
          setLoadedImages(new Map());
          return;
        }

        const imageMap = new Map<string, HTMLImageElement>();

        for (const imageData of floorplandata.images) {
          if (imageData.visible === false) continue;

          try {
            const img = new window.Image();
            img.crossOrigin = "anonymous"; // Handle CORS for local images

            await new Promise<void>((resolve, reject) => {
              img.onload = () => resolve();
              img.onerror = () =>
                reject(new Error(`Failed to load: ${imageData.src}`));
              img.src = imageData.src;
            });

            imageMap.set(imageData.id, img);
          } catch (error) {
            console.warn(
              `Failed to load preview image ${imageData.src}:`,
              error,
            );
          }
        }

        setLoadedImages(imageMap);
      };

      loadImages();
    }, [floorplandata.images]);
    // Calculate scale for fitting content
    const { scale } = useMemo(() => {
      const { walls, tables, images } = floorplandata;

      // If no data, return default scale
      if (!walls.length && !tables.length && !images?.length) {
        return {
          scale: 1,
        };
      }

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

      // Include image bounds (images are positioned from top-left corner, not center)
      images?.forEach((imageData) => {
        if (imageData.visible === false) return;

        const { transform } = imageData;
        const scaledWidth = transform.width * transform.scaleX;
        const scaledHeight = transform.height * transform.scaleY;

        minX = Math.min(minX, transform.x);
        maxX = Math.max(maxX, transform.x + scaledWidth);
        minY = Math.min(minY, transform.y);
        maxY = Math.max(maxY, transform.y + scaledHeight);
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
    }, [floorplandata, width, height]);

    // Limit elements for performance in preview (max 50 walls, 50 tables)
    const maxElements = 50;
    const limitedWalls = floorplandata.walls.slice(0, maxElements);
    const limitedTables = floorplandata.tables.slice(0, maxElements);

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
            {floorplandata.images?.map((imageData) => {
              if (imageData.visible === false) return null;

              const loadedImage = loadedImages.get(imageData.id);
              if (!loadedImage) return null;

              const { transform } = imageData;

              return (
                <KonvaImage
                  key={imageData.id}
                  image={loadedImage}
                  x={transform.x}
                  y={transform.y}
                  scaleX={transform.scaleX}
                  scaleY={transform.scaleY}
                  rotation={transform.rotation}
                  width={transform.width}
                  height={transform.height}
                  opacity={0.9} // Match main canvas opacity
                />
              );
            })}

            {limitedWalls.map((wall) => (
              <Line
                key={wall.id}
                points={[wall.start.x, wall.start.y, wall.end.x, wall.end.y]}
                stroke="white"
                strokeWidth={3}
                lineCap="round"
                lineJoin="round"
              />
            ))}
            {limitedTables.map((table) => {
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

        {/* Show placeholder if no content */}
        {limitedWalls.length === 0 &&
          limitedTables.length === 0 &&
          (!floorplandata.images?.length ||
            floorplandata.images.every((img) => img.visible === false)) && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
              No floorplan data
            </div>
          )}
      </div>
    );
  },
);

FloorplanPreview.displayName = "FloorplanPreview";
