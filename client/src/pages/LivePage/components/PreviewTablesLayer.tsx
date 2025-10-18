import { Layer } from "react-konva";
import { useTableContext } from "@/pages/SandboxPage/context/TableContext";
import type { PlacedTable, TableType } from "@/types/tables";
import { PreviewTableShape } from "./PreviewTableShape";

interface PreviewTablesLayerProps {
  tables: PlacedTable[];
  userTableId: string | null;
}

export const PreviewTablesLayer: React.FC<PreviewTablesLayerProps> = ({
  tables,
  userTableId,
}) => {
  const { tableTypes } = useTableContext();

  return (
    <Layer>
      {tables.map((table) => {
        const tableType = tableTypes.find((tt) => tt.id === table.typeId);
        if (!tableType) return null;

        const modifiedTableType: TableType = {
          ...tableType,
          label: "",
          capacity: 0,
        };

        const isUserTable = table.id === userTableId;

        return (
          <PreviewTableShape
            key={table.id}
            table={table}
            tableType={modifiedTableType}
            availabilityStatus={isUserTable ? "available" : null}
            currentGuestCount={0}
          />
        );
      })}
    </Layer>
  );
};
