import { useState, useMemo } from "react";
import type { PlacedTable } from "@/types/tables";
import type { Wall, AnchorPoint } from "../WallsLayer";

export const useSceneObjects = () => {
  // scene objects
  const [tables, setTables] = useState<PlacedTable[]>([]);
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [walls, setWalls] = useState<Wall[]>([]);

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
