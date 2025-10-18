import { useCallback, useRef } from "react";
import type { PlacedTable } from "@/types/tables";
import { toast } from "sonner";

interface UseCopyPasteProps {
  selectedTableId: string | null;
  tables: PlacedTable[];
  onTableAdd: (table: PlacedTable) => void;
  getWorldPointer: () => { x: number; y: number } | null;
  snapToGrid: (point: { x: number; y: number }) => { x: number; y: number };
}

export const useCopyPaste = ({
  selectedTableId,
  tables,
  onTableAdd,
  getWorldPointer,
  snapToGrid,
}: UseCopyPasteProps) => {
  const copiedTableRef = useRef<PlacedTable | null>(null);

  const copyTable = useCallback(() => {
    if (!selectedTableId) return toast.warning("No table selected to copy");

    const selectedTable = tables.find((table) => table.id === selectedTableId);
    if (!selectedTable) return toast.error("Selected table not found");

    // Store a deep copy of the table (excluding the ID)
    copiedTableRef.current = {
      ...selectedTable,
      id: "", // Will be generated when pasting
    };

    toast.success("Table copied");
  }, [selectedTableId, tables]);

  const pasteTable = useCallback(() => {
    if (!copiedTableRef.current) return toast.error("No table copied");

    const worldPointer = getWorldPointer();
    if (!worldPointer) return toast.error("Cannot determine paste position");

    const snappedPosition = snapToGrid(worldPointer);

    const newTable: PlacedTable = {
      ...copiedTableRef.current,
      id: `table-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      x: snappedPosition.x,
      y: snappedPosition.y,
      assignedGuests: [],
    };

    onTableAdd(newTable);
    return toast.success("Table pasted");
  }, [getWorldPointer, snapToGrid, onTableAdd, copiedTableRef]);

  return {
    copyTable,
    pasteTable,
    hasCopiedTable: !!copiedTableRef.current,
  };
};
