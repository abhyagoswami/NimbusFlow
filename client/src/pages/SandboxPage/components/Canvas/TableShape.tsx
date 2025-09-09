import { Group, Rect, Circle, Transformer, Text } from "react-konva";
import React, { useEffect, useRef } from "react";
import type { PlacedTable, TableType } from "@/types/tables";
import type Konva from "konva";

type Props = {
  table: PlacedTable;
  tableType: TableType;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (t: PlacedTable) => void;
};

export const TableShape = ({
  table,
  tableType,
  isSelected,
  onSelect,
  onChange,
}: Props) => {
  const groupRef = useRef<Konva.Group>(null);
  const trRef = useRef<Konva.Transformer>(null);
  const textRef = useRef<Konva.Text>(null);

  const isRound = tableType.kind === "round";
  const w = tableType.width;
  const h = tableType.height;

  const labelText =
    tableType.label ??
    (tableType.capacity > 0 ? String(tableType.capacity) : "");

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
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onTransform={() => {
          const node = groupRef.current;
          if (!node) return;
          const rot = node.rotation();
          node.scaleX(1);
          node.scaleY(1);
          onChange({ ...table, rotation: rot });
        }}
        onDragEnd={(e) => {
          onChange({ ...table, x: e.target.x(), y: e.target.y() });
        }}
      >
        {isRound ? (
          <Circle
            radius={Math.max(w, h) / 2}
            fill={tableType.fill ?? "#fff"}
            stroke={isSelected ? "#3b82f6" : (tableType.stroke ?? "#222")}
            strokeWidth={isSelected ? 3 : 1}
            shadowForStrokeEnabled={false}
            hitStrokeWidth={10}
          />
        ) : (
          <Rect
            x={-w / 2}
            y={-h / 2}
            width={w}
            height={h}
            cornerRadius={8}
            fill={tableType.fill ?? "#fff"}
            stroke={isSelected ? "#3b82f6" : (tableType.stroke ?? "#222")}
            strokeWidth={isSelected ? 3 : 1}
            shadowForStrokeEnabled={false}
            hitStrokeWidth={10}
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
            fill={isSelected ? "#3b82f6" : "#333"}
            listening={false}
          />
        )}
      </Group>

      {isSelected && (
        <Transformer
          ref={trRef}
          enabledAnchors={[]}
          rotateEnabled
          rotationSnaps={[0, 90, 180, 270]}
          rotationSnapTolerance={5}
          borderEnabled
        />
      )}
    </>
  );
};
