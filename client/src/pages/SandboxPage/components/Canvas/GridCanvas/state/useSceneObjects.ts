import { useState, useMemo } from "react";
import type { PlacedTable } from "@/types/tables";
import type { Wall, AnchorPoint } from "../layers/WallsLayer";
import type { Table } from "@/types/Konva";

export const useSceneObjects = (
  initialWalls: Wall[] = [],
  initialTables: Table[] = [],
) => {
  // Convert Table[] to PlacedTable[] explicitly
  const convertToPlacedTables = (tables: Table[]): PlacedTable[] => {
    return tables.map((table) => ({
      id: table.id,
      typeId: table.typeId,
      x: table.x,
      y: table.y,
      rotation: table.rotation,
      assignedCount: table.assignedCount,
      customWidth: table.customWidth,
      customHeight: table.customHeight,
      assignedGuests: table.assignedGuests ?? [],
    }));
  };

  // scene objects
  const [tables, setTables] = useState<PlacedTable[]>(
    convertToPlacedTables(initialTables),
  );
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [walls, setWalls] = useState<Wall[]>(initialWalls);

  // derived anchors from walls
  const anchorPoints = useMemo<AnchorPoint[]>(
    () =>
      walls.flatMap((w) => [
        {
          id: `${w.id}:start`,
          wallId: w.id,
          end: "start" as const,
          x: w.start.x,
          y: w.start.y,
        },
        {
          id: `${w.id}:end`,
          wallId: w.id,
          end: "end" as const,
          x: w.end.x,
          y: w.end.y,
        },
      ]),
    [walls],
  );

  return {
    tables,
    setTables,
    selectedTableId,
    setSelectedTableId,
    walls,
    setWalls,
    anchorPoints,
  };
};
