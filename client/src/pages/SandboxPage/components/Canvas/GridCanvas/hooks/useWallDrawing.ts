import { useState, useCallback } from "react";
import { dist2 } from "@/pages/SandboxPage/utils/geom";
import type { AnchorPoint, Point } from "../WallsLayer";

const AXIS_PX = 12; // straight-line snap threshold (px)

interface UseWallDrawingProps {
  anchorPoints: AnchorPoint[];
  stageScale: number;
  gridSize: number;
  onWallComplete: (wall: { start: Point; end: Point }) => void;
  onError: (message: string) => void;
}

export const useWallDrawing = ({
  anchorPoints,
  stageScale,
  gridSize,
  onWallComplete,
  onError,
}: UseWallDrawingProps) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [draftStart, setDraftStart] = useState<Point | null>(null);
  const [draftEnd, setDraftEnd] = useState<Point | null>(null);
  const [hoverAnchor, setHoverAnchor] = useState<AnchorPoint | null>(null);
  const [activeAnchor, setActiveAnchor] = useState<AnchorPoint | null>(null);

  // Snap point to grid
  const snapToGrid = useCallback(
    (pt: Point): Point => ({
      x: Math.round(pt.x / gridSize) * gridSize,
      y: Math.round(pt.y / gridSize) * gridSize,
    }),
    [gridSize],
  );

  const getNearestAnchor = useCallback(
    (
      pointer: Point,
      excludeId?: string,
    ): { anchor: AnchorPoint | null; d2: number } =>
      anchorPoints.reduce<{ anchor: AnchorPoint | null; d2: number }>(
        (best, a) => {
          if (excludeId && a.id === excludeId) return best;
          const d2val = dist2(pointer, a);
          return d2val < best.d2 ? { anchor: a, d2: d2val } : best;
        },
        { anchor: null, d2: Infinity },
      ),
    [anchorPoints],
  );

  const handlePointerMove = useCallback(
    (worldPointer: Point) => {
      // snapping hover logic
      const { anchor, d2 } = getNearestAnchor(worldPointer, activeAnchor?.id);
      const enter2 = (14 / stageScale) ** 2;
      const exit2 = (10 / stageScale) ** 2;

      if (!hoverAnchor) {
        if (anchor && d2 <= enter2) setHoverAnchor(anchor);
      } else {
        const cur2 = dist2(worldPointer, hoverAnchor);
        if (cur2 > exit2) {
          if (anchor && d2 <= enter2 && anchor.id !== hoverAnchor.id) {
            setHoverAnchor(anchor);
          } else if (!anchor || d2 > enter2) {
            setHoverAnchor(null);
          }
        }
      }

      // update draft end while drawing (with axis snap)
      if (isDrawing && draftStart) {
        let end = hoverAnchor
          ? { x: hoverAnchor.x, y: hoverAnchor.y }
          : worldPointer;

        const snapThreshold = AXIS_PX / stageScale;
        const dx = Math.abs(end.x - draftStart.x);
        const dy = Math.abs(end.y - draftStart.y);
        if (dx < snapThreshold || dy < snapThreshold) {
          if (dx <= dy)
            end = { ...end, x: draftStart.x }; // snap vertical
          else end = { ...end, y: draftStart.y }; // snap horizontal
        }

        setDraftEnd(snapToGrid(end));
      }
    },
    [
      getNearestAnchor,
      activeAnchor?.id,
      stageScale,
      hoverAnchor,
      isDrawing,
      draftStart,
      snapToGrid,
    ],
  );

  const handleStageClick = useCallback(
    (worldPointer: Point) => {
      // start wall
      if (!isDrawing) {
        setActiveAnchor(hoverAnchor ?? null);
        const start = hoverAnchor
          ? { x: hoverAnchor.x, y: hoverAnchor.y }
          : worldPointer;

        setIsDrawing(true);
        setDraftStart(snapToGrid(start));
        setDraftEnd(snapToGrid(start));
        return;
      }

      // finish wall
      if (isDrawing && draftStart) {
        const endCandidate = hoverAnchor
          ? { x: hoverAnchor.x, y: hoverAnchor.y }
          : (draftEnd ?? worldPointer);

        const start = snapToGrid(draftStart);
        const end = snapToGrid(endCandidate);
        const lengthPx = Math.hypot(end.x - start.x, end.y - start.y);

        if (lengthPx === 0) {
          onError("Wall length cannot be 0.0 m.");
          return;
        }

        onWallComplete({ start, end });

        setIsDrawing(false);
        setDraftStart(null);
        setDraftEnd(null);
        setHoverAnchor(null);
        setActiveAnchor(null);
      }
    },
    [
      onError,
      isDrawing,
      hoverAnchor,
      snapToGrid,
      draftStart,
      draftEnd,
      onWallComplete,
    ],
  );

  const cancelDrawing = useCallback(() => {
    setIsDrawing(false);
    setDraftStart(null);
    setDraftEnd(null);
    setHoverAnchor(null);
    setActiveAnchor(null);
  }, []);

  const draftWall =
    isDrawing && draftStart && draftEnd
      ? { start: draftStart, end: draftEnd }
      : null;

  return {
    isDrawing,
    draftWall,
    hoverAnchor,
    handlePointerMove,
    handleStageClick,
    cancelDrawing,
  };
};
