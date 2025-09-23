export type TableKind = "round" | "rect";

export interface TableType {
  id: string;
  name: string;
  kind: TableKind;
  capacity: number;
  width: number;
  height: number;
  fill?: string;
  stroke?: string;
  label?: string;
}

export interface PlacedTable {
  id: string;
  typeId: string;
  x: number;
  y: number;
  rotation?: number;
  assignedCount?: number;
  customWidth?: number; // Custom width if resized
  customHeight?: number; // Custom height if resized
  assignedGuests?: string[]; // Array of guest IDs assigned to this table
}
