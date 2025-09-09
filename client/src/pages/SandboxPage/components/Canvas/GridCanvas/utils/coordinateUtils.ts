import { useCallback } from "react";
import type Konva from "konva";
import type { Point } from "./types";
import { GRID_SIZE } from "./constants";

export const useCoordinateUtils = (
  stageRef: React.RefObject<Konva.Stage | null>,
) => {
  // pointer in world coords
  const getWorldPointer = useCallback((): Point | null => {
    const stage = stageRef.current;
    const p = stage?.getPointerPosition();
    if (!stage || !p) return null;
    const inv = stage.getAbsoluteTransform().copy().invert();
    return inv.point(p);
  }, [stageRef]);

  // world to screen (for HTML input overlay)
  const worldToScreen = useCallback(
    (pt: Point): { x: number; y: number } => {
      const stage = stageRef.current;
      if (!stage) return { x: pt.x, y: pt.y };
      const t = stage.getAbsoluteTransform();
      return t.point(pt);
    },
    [stageRef],
  );

  // Snap point to grid
  const snapToGrid = useCallback((pt: Point): Point => {
    const snappedX = Math.round(pt.x / GRID_SIZE) * GRID_SIZE;
    const snappedY = Math.round(pt.y / GRID_SIZE) * GRID_SIZE;
    return { x: snappedX, y: snappedY };
  }, []);

  return {
    getWorldPointer,
    worldToScreen,
    snapToGrid,
  };
};
