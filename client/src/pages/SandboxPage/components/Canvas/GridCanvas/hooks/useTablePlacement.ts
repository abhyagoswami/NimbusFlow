import { useState, useCallback, useEffect } from "react";
import type { PlacedTable } from "@/types/tables";
import { useTableContext } from "@/pages/SandboxPage/context/TableContext";
import type { Point } from "../utils/types";
import { toast } from "sonner";

interface UseTablePlacementProps {
  activeTableId: string | null;
  stageScale: number;
  gridSize: number;
  onTablePlace: (table: PlacedTable) => void;
  onError: (message: string) => void;
  snapToGrid: (point: Point) => Point;
}

type PlacementMode = "click" | "drag" | "detecting";

export const useTablePlacement = ({
  activeTableId,
  stageScale,
  onTablePlace,
  onError,
  snapToGrid,
}: UseTablePlacementProps) => {
  const { tableTypes } = useTableContext();
  const [isPlacing, setIsPlacing] = useState(false);
  const [previewPosition, setPreviewPosition] = useState<Point | null>(null);
  const [placementMode, setPlacementMode] =
    useState<PlacementMode>("detecting");
  const [isDragging, setIsDragging] = useState(false);

  const cancelPlacement = useCallback(() => {
    setIsPlacing(false);
    setPreviewPosition(null);
    setPlacementMode("detecting");
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (worldPointer: Point) => {
      if (!activeTableId) return;

      const snappedPos = snapToGrid(worldPointer);
      setPreviewPosition(snappedPos);

      if (isPlacing && placementMode === "detecting") {
        // detect if dragging
        const dragThreshold = 5 / stageScale; // 5px in world coords
        // For detecting mode, we start checking from the preview position
        if (previewPosition) {
          const distance = Math.hypot(
            worldPointer.x - previewPosition.x,
            worldPointer.y - previewPosition.y,
          );

          if (distance > dragThreshold) {
            setPlacementMode("drag");
            setIsDragging(true);
          }
        }
      }
    },
    [
      activeTableId,
      snapToGrid,
      isPlacing,
      placementMode,
      stageScale,
      previewPosition,
    ],
  );

  const handleMouseDown = useCallback((_worldPointer: Point) => {
    // TODO: IMPLEMENT DRAGGING MODE
    return false;
  }, []);

  const handleMouseUp = useCallback((_worldPointer: Point) => {
    // TODO: IMPLEMENT DRAGGING MODE
    return false;
  }, []);

  const handleStageClick = useCallback(
    (worldPointer: Point) => {
      if (!activeTableId)
        return toast.warning("Select a table to start placing");

      // place table based on active table type
      const tableType = tableTypes.find((t) => t.id === activeTableId);
      if (!tableType) {
        onError("Table type not found");
        return toast.error("Something went wrong. Table type not found");
      }

      const pos = snapToGrid(worldPointer);
      const newTable: PlacedTable = {
        id: `table-${Date.now()}`,
        typeId: activeTableId,
        x: pos.x,
        y: pos.y,
        rotation: 0,
        customWidth: tableType.width,
        customHeight: tableType.height,
        assignedGuests: [],
      };

      onTablePlace(newTable);

      setPreviewPosition(pos); // preview should still be active after placement
    },
    [activeTableId, snapToGrid, onTablePlace, onError, tableTypes],
  );

  const previewTable =
    activeTableId && previewPosition
      ? {
          id: "preview-table",
          typeId: activeTableId,
          x: previewPosition.x,
          y: previewPosition.y,
          rotation: 0,
        }
      : null;

  const tableType = activeTableId
    ? tableTypes.find((t) => t.id === activeTableId)
    : null;

  useEffect(() => {
    if (!activeTableId) {
      cancelPlacement();
    } else {
      // newly selected table positioned at origin
      setPreviewPosition({ x: 0, y: 0 });
    }
  }, [activeTableId, cancelPlacement]);

  return {
    isPlacing,
    previewTable,
    previewTableType: tableType,
    placementMode,
    isDragging,
    handleMouseMove,
    handleMouseDown,
    handleMouseUp,
    handleStageClick,
    cancelPlacement,
  };
};
