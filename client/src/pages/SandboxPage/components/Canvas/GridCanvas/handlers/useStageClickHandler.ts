import { useCallback } from "react";
import type { KonvaEventObject } from "konva/lib/Node";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { PlacedTable } from "@/types/tables";
import type { Point } from "../utils/types";
import type { useWallDrawing } from "../hooks/useWallDrawing";
import type { useTablePlacement } from "../hooks/useTablePlacement";
import type { useTextPlacement } from "../hooks/useTextPlacement";

type StageClickHandlerProps = {
  tool: Tool;
  activeTableId: string | null;
  getWorldPointer: () => Point | null;
  snapToGrid: (pt: Point) => Point;
  wallDrawing: ReturnType<typeof useWallDrawing>;
  tablePlacement: ReturnType<typeof useTablePlacement>;
  textPlacement: ReturnType<typeof useTextPlacement>;
  setSelectedTableId: React.Dispatch<React.SetStateAction<string | null>>;
  setSelectedTextId: React.Dispatch<React.SetStateAction<string | null>>;
  setTables: React.Dispatch<React.SetStateAction<PlacedTable[]>>;
};

export const useStageClickHandler = ({
  tool,
  activeTableId: _activeTableId,
  getWorldPointer,
  snapToGrid: _snapToGrid,
  wallDrawing,
  tablePlacement,
  textPlacement,
  setSelectedTableId,
  setSelectedTextId,
  setTables: _setTables,
}: StageClickHandlerProps) => {
  const handleStageClick = useCallback(
    (e: KonvaEventObject<MouseEvent>) => {
      if (e.target !== e.target.getStage()) return;

      const tryHandleToolStageClick = (
        desiredTool: Tool,
        toolHandler:
          | typeof wallDrawing
          | typeof tablePlacement
          | typeof textPlacement,
      ) => {
        if (tool !== desiredTool) return false;
        const wp = getWorldPointer();
        return !wp ? false : toolHandler.handleStageClick(wp);
      };

      if (
        tryHandleToolStageClick("wall", wallDrawing) ||
        tryHandleToolStageClick("table", tablePlacement) ||
        tryHandleToolStageClick("text", textPlacement)
      )
        return;

      // options exhausted, deselect table/text on empty space
      setSelectedTableId(null);
      setSelectedTextId(null);
    },
    [
      tool,
      getWorldPointer,
      wallDrawing,
      tablePlacement,
      textPlacement,
      setSelectedTableId,
      setSelectedTextId,
    ],
  );

  return { handleStageClick };
};
