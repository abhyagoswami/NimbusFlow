import React, { createContext, useContext, useState, useCallback } from "react";
import type { TableType } from "@/types/tables";

interface TableContextType {
  tableTypes: TableType[];
  addCustomTable: (table: Omit<TableType, "id">) => void;
}

const TableContext = createContext<TableContextType | undefined>(undefined);

// eslint-disable-next-line react-refresh/only-export-components
export const useTableContext = () => {
  const context = useContext(TableContext);
  if (!context) {
    throw new Error("useTableContext must be used within a TableProvider");
  }
  return context;
};

interface TableProviderProps {
  children: React.ReactNode;
  initialTableTypes: TableType[];
}

export const TableProvider: React.FC<TableProviderProps> = ({
  children,
  initialTableTypes,
}) => {
  const [tableTypes, setTableTypes] = useState<TableType[]>(initialTableTypes);

  const addCustomTable = useCallback((table: Omit<TableType, "id">) => {
    const newTable: TableType = {
      ...table,
      id: `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setTableTypes((prev) => {
      if (!prev || !prev.length) return [newTable];
      return [...prev, newTable];
    });
  }, []);

  return (
    <TableContext.Provider value={{ tableTypes, addCustomTable }}>
      {children}
    </TableContext.Provider>
  );
};
