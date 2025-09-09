import { useCallback } from "react";
import type { PlacedTable } from "@/types/tables";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import { GRID_SIZE } from "../utils/constants";

type TableHandlersProps = {
  tool: Tool;
  setSelectedTableId: React.Dispatch<React.SetStateAction<string | null>>;
  setTables: React.Dispatch<React.SetStateAction<PlacedTable[]>>;
};

export const useTableHandlers = ({
  tool,
  setSelectedTableId,
  setTables,
}: TableHandlersProps) => {
  const handleTableSelect = useCallback(
    (tableId: string) => {
      if (tool === "select") {
        setSelectedTableId(tableId);
      }
    },
    [tool, setSelectedTableId],
  );

  const handleTableChange = useCallback(
    (updated: PlacedTable) => {
      // Snap table to grid
      const snapped: PlacedTable = {
        ...updated,
        x: Math.round(updated.x / GRID_SIZE) * GRID_SIZE,
        y: Math.round(updated.y / GRID_SIZE) * GRID_SIZE,
      };
      setTables((prev) => prev.map((t) => (t.id === snapped.id ? snapped : t)));
    },
    [setTables],
  );

  return {
    handleTableSelect,
    handleTableChange,
  };
};
