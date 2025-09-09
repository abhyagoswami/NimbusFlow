import { useCallback } from "react";
import type { KonvaEventObject } from "konva/lib/Node";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { PlacedTable } from "@/types/tables";
import type { Point } from "../utils/types";
import type { useWallDrawing } from "../hooks/useWallDrawing";
import { TABLE_TYPES } from "@/data/tableTypes";

type StageClickHandlerProps = {
  tool: Tool;
  activeTableId: string | null;
  getWorldPointer: () => Point | null;
  snapToGrid: (pt: Point) => Point;
  wallDrawing: ReturnType<typeof useWallDrawing>;
  setSelectedTableId: React.Dispatch<React.SetStateAction<string | null>>;
  setTables: React.Dispatch<React.SetStateAction<PlacedTable[]>>;
};

export const useStageClickHandler = ({
  tool,
  activeTableId,
  getWorldPointer,
  snapToGrid,
  wallDrawing,
  setSelectedTableId,
  setTables,
}: StageClickHandlerProps) => {
  // table placement on empty stage click
  const handleStageClick = useCallback(
    (e: KonvaEventObject<MouseEvent>) => {
      // Only handle clicks on the stage itself (empty areas), not on objects
      if (e.target !== e.target.getStage()) return;

      if (tool === "wall") {
        const wp = getWorldPointer();
        if (!wp) return;
        wallDrawing.handleStageClick(wp);
        return; // Don't continue with other logic when in wall mode
      }

      // Only deselect table when clicking empty space
      setSelectedTableId(null);

      // Only place tables when clicking empty space and not in select mode
      if (activeTableId) {
        const tt = TABLE_TYPES.find((t) => t.id === activeTableId);
        const wp = getWorldPointer();
        if (!tt || !wp) return;

        const pos = snapToGrid(wp);
        const newTable: PlacedTable = {
          id: `table-${Date.now()}`,
          typeId: activeTableId,
          x: pos.x,
          y: pos.y,
          rotation: 0,
        };
        setTables((prev) => [...prev, newTable]);
      }
    },
    [
      tool,
      activeTableId,
      getWorldPointer,
      snapToGrid,
      wallDrawing,
      setSelectedTableId,
      setTables,
    ],
  );

  return { handleStageClick };
};
