import type { LucideIcon } from "lucide-react";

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
  icon?: LucideIcon;
}

export interface PlacedTable {
  id: string;
  typeId: string;
  x: number;
  y: number;
  rotation?: number;
  assignedCount?: number;
}
