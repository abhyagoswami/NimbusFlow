import { Layer } from "react-konva";
import { TableShape } from "@/pages/SandboxPage/components/Canvas/TableShape";
import { useTableContext } from "@/pages/SandboxPage/context/TableContext";
import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";
import type { PlacedTable, TableType } from "@/types/tables";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { Mode } from "@/types/Mode";

interface TablesLayerProps {
  tables: PlacedTable[];
  selectedTableId: string | null;
  tool: Tool;
  mode: Mode;
  selectedGuest?: unknown; // from seating context
  previewTable?: PlacedTable | null;
  previewTableType?: TableType | null; // Table type for preview
  onTableSelect: (tableId: string) => void;
  onTableChange: (table: PlacedTable) => void;
  onDropOnTable?: (tableId: string) => void;
  onTableErase?: (tableId: string) => void;
}

export const TablesLayer: React.FC<TablesLayerProps> = ({
  tables,
  selectedTableId,
  tool,
  mode,
  selectedGuest,
  previewTable,
  previewTableType,
  onTableSelect,
  onTableChange,
  onDropOnTable,
  onTableErase,
}) => {
  const { tableTypes } = useTableContext();
  const { getTableAvailability, getGuestsOnTable } = useSeating();

  return (
    <Layer>
      {tables.map((table) => {
        const tableType = tableTypes.find((tt) => tt.id === table.typeId);
        if (!tableType) return null;

        const handleClick = () => {
          if (tool === "erase" && onTableErase) {
            onTableErase(table.id);
            return;
          }
          if (mode === "assign" && selectedGuest && onDropOnTable) {
            onDropOnTable(table.id);
            return;
          }
          onTableSelect(table.id);
        };

        // Get availability status for highlighting in assign mode
        const availabilityStatus =
          mode === "assign" && selectedGuest
            ? getTableAvailability(table.id, tableType.capacity)
            : null;

        // Get current guest count for this table
        const currentGuestCount = getGuestsOnTable(table.id).length;

        return (
          <TableShape
            key={table.id}
            table={table}
            tableType={tableType}
            isSelected={selectedTableId === table.id && tool === "select"}
            tool={tool}
            onSelect={handleClick}
            onChange={onTableChange}
            availabilityStatus={availabilityStatus}
            currentGuestCount={currentGuestCount}
          />
        );
      })}

      {/* Preview table */}
      {previewTable && previewTableType && (
        <TableShape
          key="preview-table"
          table={previewTable}
          tableType={previewTableType}
          isSelected={false}
          tool={tool}
          onSelect={() => {}} // No-op for preview
          onChange={() => {}} // No-op for preview
          isPreview={true}
        />
      )}
    </Layer>
  );
};
