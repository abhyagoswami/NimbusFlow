import { Layer } from "react-konva";
import { TableShape } from "../TableShape";
import { TABLE_TYPES } from "@/data/tableTypes";
import type { PlacedTable } from "@/types/tables";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { Mode } from "@/types/Mode";

interface TablesLayerProps {
  tables: PlacedTable[];
  selectedTableId: string | null;
  tool: Tool;
  mode: Mode;
  selectedGuest?: unknown; // from seating context
  onTableSelect: (tableId: string) => void;
  onTableChange: (table: PlacedTable) => void;
  onDropOnTable?: (tableId: string) => void;
}

export const TablesLayer: React.FC<TablesLayerProps> = ({
  tables,
  selectedTableId,
  tool,
  mode,
  selectedGuest,
  onTableSelect,
  onTableChange,
  onDropOnTable,
}) => {
  return (
    <Layer>
      {tables.map((table) => {
        const tableType = TABLE_TYPES.find((tt) => tt.id === table.typeId);
        if (!tableType) return null;

        const handleClick = () => {
          if (mode === "assign" && selectedGuest && onDropOnTable) {
            onDropOnTable(table.id);
            return;
          }
          onTableSelect(table.id);
        };

        return (
          <TableShape
            key={table.id}
            table={table}
            tableType={tableType}
            isSelected={selectedTableId === table.id && tool === "select"}
            onSelect={handleClick}
            onChange={onTableChange}
          />
        );
      })}
    </Layer>
  );
};
