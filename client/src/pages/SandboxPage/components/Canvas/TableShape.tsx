import { Group, Rect, Circle, Transformer, Text } from "react-konva";
import { useEffect, useRef } from "react";
import type { PlacedTable, TableType } from "@/types/tables";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type Konva from "konva";

type Props = {
  table: PlacedTable;
  tableType: TableType;
  isSelected: boolean;
  tool: Tool;
  onSelect: () => void;
  onChange: (t: PlacedTable) => void;
  isPreview?: boolean;
  // For capacity highlighting in assign mode
  availabilityStatus?: "available" | "full" | null;
  // Current number of guests assigned to this table
  currentGuestCount?: number;
};

export const TableShape = ({
  table,
  tableType,
  isSelected,
  tool,
  onSelect,
  onChange,
  isPreview = false,
  availabilityStatus = null,
  currentGuestCount = 0,
}: Props) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const textRef = useRef<Konva.Text>(null);

  const isRound = tableType.kind === "round";
  // Use custom dimensions if available, otherwise fall back to table type defaults
  const w = table.customWidth ?? tableType.width;
  const h = table.customHeight ?? tableType.height;

  // Calculate label text based on capacity and current guests
  const labelText = (() => {
    if (tableType.label) {
      return tableType.label;
    }

    if (tableType.capacity <= 0) {
      return "";
    }

    if (currentGuestCount >= tableType.capacity) {
      return "full";
    }

    // If table has guests but isn't full, show remaining spaces/capacity
    if (currentGuestCount > 0) {
      const remainingSpaces = tableType.capacity - currentGuestCount;
      return `${remainingSpaces}/${tableType.capacity}`;
    }

    // If no guests assigned, show full capacity
    return String(tableType.capacity);
  })();

  // Get fill and stroke colors based on availability status or if in erase mode
  const getStyleColors = () => {
    if (isPreview) {
      return {
        fill: "rgba(59, 130, 246, 0.3)", // Semi-transparent blue for preview
        stroke: "#3b82f6", // Blue stroke for preview
      };
    }

    if (tool === "erase") {
      return {
        // red
        fill: "#ffcccc",
        stroke: "#ff4444",
      };
    }

    // Capacity highlighting in assign mode
    if (availabilityStatus === "available") {
      return {
        fill: "rgba(34, 197, 94, 0.3)", // Light green for available
        stroke: "#22c55e", // Green stroke
      };
    }

    if (availabilityStatus === "full") {
      return {
        fill: "rgba(239, 68, 68, 0.3)", // Light red for full
        stroke: "#ef4444", // Red stroke
      };
    }

    // Default colors
    if (isSelected) {
      return {
        fill: tableType.fill ?? "#fff",
        stroke: "#3b82f6",
      };
    }

    return {
      fill: tableType.fill ?? "#fff",
      stroke: tableType.stroke ?? "#222",
    };
  };

  const { fill, stroke } = getStyleColors();

  useEffect(() => {
    if (!trRef.current || !groupRef.current) return;
    if (isSelected) {
      trRef.current.nodes([groupRef.current]);
      trRef.current.getLayer()?.batchDraw();
    } else {
      trRef.current.nodes([]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  useEffect(() => {
    if (!textRef.current) return;
    const rect = textRef.current.getClientRect({
      skipShadow: true,
      skipStroke: true,
    });
    textRef.current.offsetX(rect.width / 2);
    textRef.current.offsetY(rect.height / 2);
    textRef.current.getLayer()?.batchDraw();
  }, [labelText, w, h]);

  return (
    <>
      <Group
        ref={groupRef}
        x={table.x}
        y={table.y}
        rotation={table.rotation}
        draggable={tool !== "erase" && !isPreview}
        listening={!isPreview} // Disable all event listening for preview
        onClick={isPreview ? undefined : onSelect}
        onTap={isPreview ? undefined : onSelect}
        onTransform={() => {
          const node = groupRef.current;
          if (!node) return;

          const scaleX = node.scaleX();
          const scaleY = node.scaleY();
          const rotation = node.rotation();

          // Calculate new dimensions based on scale
          const newWidth = w * Math.abs(scaleX);
          const newHeight = h * Math.abs(scaleY);

          // Reset scale to 1 to avoid compound scaling
          node.scaleX(1);
          node.scaleY(1);

          // Update table with new dimensions and rotation
          onChange({
            ...table,
            rotation,
            customWidth: newWidth,
            customHeight: newHeight,
          });
        }}
        onDragStart={() => {
          // Auto-select the table when dragging starts
          if (!isSelected) {
            onSelect();
          }
        }}
        onDragMove={(e) => {
          // Update position in real-time while dragging
          onChange({ ...table, x: e.target.x(), y: e.target.y() });
        }}
        onDragEnd={(e) => {
          onChange({ ...table, x: e.target.x(), y: e.target.y() });
        }}
      >
        {isRound ? (
          <Circle
            radius={Math.max(w, h) / 2}
            fill={fill}
            stroke={stroke}
            strokeWidth={
              isPreview
                ? 2
                : tool === "erase"
                  ? 3
                  : isSelected
                    ? 3
                    : availabilityStatus
                      ? 2
                      : 1
            }
            shadowForStrokeEnabled={false}
            hitStrokeWidth={isPreview ? 0 : 10}
            listening={!isPreview} // Disable event listening for preview shapes
            name={tool === "erase" ? "canvas-erasable-object" : undefined}
            dash={isPreview ? [5, 5] : undefined} // Dashed outline for preview
          />
        ) : (
          <Rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            cornerRadius={8}
            fill={fill}
            stroke={stroke}
            strokeWidth={
              isPreview
                ? 2
                : tool === "erase"
                  ? 3
                  : isSelected
                    ? 3
                    : availabilityStatus
                      ? 2
                      : 1
            }
            shadowForStrokeEnabled={false}
            hitStrokeWidth={isPreview ? 0 : 10}
            listening={!isPreview} // Disable event listening for preview shapes
            name={tool === "erase" ? "canvas-erasable-object" : undefined}
            dash={isPreview ? [5, 5] : undefined} // Dashed outline for preview
          />
        )}

        {labelText && (
          <Text
            ref={textRef}
            x={0}
            y={0}
            text={labelText}
            fontSize={Math.max(12, Math.min(w, h) * 0.28)}
            fontStyle="bold"
            fill={isPreview ? "#3b82f6" : isSelected ? "#3b82f6" : "#333"}
            listening={false} // Text never listens to events
          />
        )}
      </Group>

      {isSelected && tool === "select" && (
        <Transformer
          ref={trRef}
          enabledAnchors={
            isRound
              ? ["top-left", "top-right", "bottom-left", "bottom-right"] // Corners only for circles
              : [
                  "top-left",
                  "top-center",
                  "top-right",
                  "middle-left",
                  "middle-right",
                  "bottom-left",
                  "bottom-center",
                  "bottom-right",
                ] // All anchors for rectangles
          }
          rotateEnabled
          rotationSnaps={[0, 90, 180, 270]}
          rotationSnapTolerance={5}
          borderEnabled
          keepRatio={isRound} // Keep aspect ratio for circles
          centeredScaling={false}
          ignoreStroke={true}
        />
      )}
    </>
  );
};
