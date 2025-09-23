import { useState, useCallback } from "react";
import { midpoint, unitNormal } from "@/pages/SandboxPage/utils/geom";
import type { Wall, Point } from "../layers/WallsLayer";

interface UseWallEditingProps {
  walls: Wall[];
  gridSize: number;
  stageScale: number;
  onWallUpdate: (walls: Wall[]) => void;
  worldToScreen: (point: Point) => { x: number; y: number };
}

export const useWallEditing = ({
  walls,
  gridSize,
  stageScale,
  onWallUpdate,
  worldToScreen,
}: UseWallEditingProps) => {
  const [editingWallId, setEditingWallId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<string>("");
  const [, setEditingLabelWorldPos] = useState<Point | null>(null);
  const [editorScreenPos, setEditorScreenPos] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const startEditingWall = useCallback(
    (wall: Wall) => {
      const lengthInGridUnits =
        Math.hypot(wall.end.x - wall.start.x, wall.end.y - wall.start.y) /
        gridSize;
      const mid = midpoint(wall.start, wall.end);
      const n = unitNormal(wall.start, wall.end);
      const ui = 1 / stageScale;
      const offset = 8 * ui;
      const labelWorld = { x: mid.x + n.x * offset, y: mid.y + n.y * offset };

      setEditingWallId(wall.id);
      setEditingValue(lengthInGridUnits.toFixed(1));
      setEditingLabelWorldPos(labelWorld);
      setEditorScreenPos(worldToScreen(labelWorld));
    },
    [gridSize, stageScale, worldToScreen],
  );

  const cancelEdit = useCallback(() => {
    setEditingWallId(null);
    setEditingValue("");
    setEditingLabelWorldPos(null);
    setEditorScreenPos(null);
  }, []);

  const commitEdit = useCallback(() => {
    if (!editingWallId) return cancelEdit();

    const parsed = parseFloat(editingValue);
    if (!Number.isFinite(parsed) || parsed <= 0) return cancelEdit();

    const updatedWalls = walls.map((wall) => {
      if (wall.id !== editingWallId) return wall;

      const dir = {
        x: wall.end.x - wall.start.x,
        y: wall.end.y - wall.start.y,
      };
      const len = Math.hypot(dir.x, dir.y);
      if (len === 0) return wall;

      const u = { x: dir.x / len, y: dir.y / len };
      const targetPx = parsed * gridSize; // Use grid units instead of meters
      const newEnd = {
        x: wall.start.x + u.x * targetPx,
        y: wall.start.y + u.y * targetPx,
      };

      // Snap the new end to grid
      const snappedEnd = {
        x: Math.round(newEnd.x / gridSize) * gridSize,
        y: Math.round(newEnd.y / gridSize) * gridSize,
      };

      return { ...wall, end: snappedEnd };
    });

    onWallUpdate(updatedWalls);
    cancelEdit();
  }, [editingWallId, editingValue, walls, gridSize, onWallUpdate, cancelEdit]);

  const updateEditorPosition = useCallback(() => {
    if (!editingWallId) return;

    const wall = walls.find((w) => w.id === editingWallId);
    if (!wall) return;

    const mid = midpoint(wall.start, wall.end);
    const n = unitNormal(wall.start, wall.end);
    const ui = 1 / stageScale;
    const offset = 8 * ui;
    const labelWorld = { x: mid.x + n.x * offset, y: mid.y + n.y * offset };

    setEditingLabelWorldPos(labelWorld);
    setEditorScreenPos(worldToScreen(labelWorld));
  }, [editingWallId, walls, stageScale, worldToScreen]);

  return {
    editingWallId,
    editingValue,
    editorScreenPos,
    startEditingWall,
    cancelEdit,
    commitEdit,
    updateEditorPosition,
    setEditingValue,
  };
};
