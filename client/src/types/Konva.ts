import type { TableType } from "./tables";

export type Point = {
  x: number;
  y: number;
};

export type Wall = {
  id: string;
  start: Point;
  end: Point;
  color?: string;
};

export type Table = {
  id: string;
  typeId: string;
  x: number;
  y: number;
  rotation?: number;
  assignedCount?: number;
  customWidth?: number;
  customHeight?: number;
  assignedGuests?: string[]; // Array of guest_dependent IDs assigned to this table
};

export type Text = {
  id: string;
  x: number;
  y: number;
  text: string;
  fontSize?: number;
  fontFamily?: string;
  fill?: string;
  rotation?: number;
  width?: number;
  height?: number;
};

export type CustomTable = TableType;

export type FloorplanImage = {
  id: string;
  src: string; // Path to image file (e.g., "/floorplan1.png")
  alt?: string; // Alt text for accessibility
  transform: {
    x: number;
    y: number;
    scaleX: number;
    scaleY: number;
    rotation: number;
    width: number;
    height: number;
  };
  visible?: boolean; // Whether the image should be displayed
  createdAt?: string; // ISO timestamp
};

export type FloorPlanData = {
  walls: Wall[];
  tables: Table[];
  customTables: CustomTable[];
  images?: FloorplanImage[];
  texts?: Text[];
};
