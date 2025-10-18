import { Group, Rect, Circle, Text } from "react-konva";
import { useEffect, useRef } from "react";
import type { PlacedTable, TableType } from "@/types/tables";
import type Konva from "konva";

type Props = {
  table: PlacedTable;
  tableType: TableType;
  availabilityStatus?: "available" | "full" | null;
  currentGuestCount?: number;
};

export const PreviewTableShape = ({
  table,
  tableType,
  availabilityStatus = null,
  currentGuestCount = 0,
}: Props) => {
  const groupRef = useRef<Konva.Group>(null);
  const textRef = useRef<Konva.Text>(null);

  const isRound = tableType.kind === "round";
  const w = table.customWidth ?? tableType.width;
  const h = table.customHeight ?? tableType.height;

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

    if (currentGuestCount > 0) {
      const remainingSpaces = tableType.capacity - currentGuestCount;
      return `${remainingSpaces}/${tableType.capacity}`;
    }

    return String(tableType.capacity);
  })();

  const getStyleColors = () => {
    if (availabilityStatus === "available") {
      return {
        fill: "rgba(34, 197, 94, 0.3)",
        stroke: "#22c55e",
      };
    }

    if (availabilityStatus === "full") {
      return {
        fill: "rgba(239, 68, 68, 0.3)",
        stroke: "#ef4444",
      };
    }

    return {
      fill: tableType.fill ?? "#fff",
      stroke: tableType.stroke ?? "#222",
    };
  };

  const { fill, stroke } = getStyleColors();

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
    <Group
      ref={groupRef}
      x={table.x}
      y={table.y}
      rotation={table.rotation}
      draggable={false}
      listening={false}
    >
      {isRound ? (
        <Circle
          radius={Math.min(w, h) / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth={2}
        />
      ) : (
        <Rect
          width={w}
          height={h}
          offsetX={w / 2}
          offsetY={h / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth={2}
          cornerRadius={4}
        />
      )}

      {labelText && (
        <Text
          ref={textRef}
          text={labelText}
          fontSize={Math.min(w, h) * 0.15}
          fontFamily="Arial"
          fill="#333"
          align="center"
          verticalAlign="middle"
        />
      )}
    </Group>
  );
};
