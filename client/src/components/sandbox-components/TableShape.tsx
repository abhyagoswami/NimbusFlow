import { Group, Rect, Circle, Transformer, Text } from "react-konva";
import { useEffect, useRef } from "react";
import type { PlacedTable } from "@/types/tables";
import type { TableType } from "@/types/tables";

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
  const groupRef = useRef<any>(null);
  const trRef = useRef<any>(null);
  const textRef = useRef<any>(null);

  const isRound = tableType.kind === "round";
  const w = tableType.width;
  const h = tableType.height;
  const capacity = String(tableType.capacity);

  // attach a transformer to a group being selected to allow rotations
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

  // center text on shape
  useEffect(() => {
    if (!textRef.current) return;
    const rect = textRef.current.getClientRect({
      skipShadow: true,
      skipStroke: true,
    });
    textRef.current.offsetX(rect.width / 2);
    textRef.current.offsetY(rect.height / 2);
    textRef.current.getLayer()?.batchDraw();
  }, [capacity, w, h]);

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
          // updates to reflect rotation changes
          const node = groupRef.current;
          if (!node) return;
          const rot = node.rotation();
          node.scaleX(1);
          node.scaleY(1);
          onChange({ ...table, rotation: rot });
        }}
        onDragEnd={(e) => {
          // update position of moved shape
          onChange({ ...table, x: e.target.x(), y: e.target.y() });
        }}
      >
        {isRound ? (
          <Circle
            radius={Math.max(w, h) / 2}
            fill="#fff"
            stroke={isSelected ? "#3b82f6" : "#222"}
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
            fill="#fff"
            stroke={isSelected ? "#3b82f6" : "#222"}
            strokeWidth={isSelected ? 3 : 1}
            shadowForStrokeEnabled={false}
            hitStrokeWidth={10}
          />
        )}

        {capacity && (
          <Text
            ref={textRef}
            x={0}
            y={0}
            text={capacity}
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
          borderEnabled={true}
        />
      )}
    </>
  );
};
