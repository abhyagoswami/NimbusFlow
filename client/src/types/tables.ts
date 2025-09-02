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
}

export interface PlacedTable {
  id: string;
  typeId: string;
  x: number;
  y: number;
  rotation?: number;
  assignedCount?: number; // LATER ADDITION TO SHOW TABLE CAPACITY
}
