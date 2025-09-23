import { useState, useCallback } from "react";
import { dist2 } from "@/pages/SandboxPage/utils/geom";
import type { AnchorPoint, Point } from "../layers/WallsLayer";

const AXIS_PX = 12; // straight-line snap threshold (px)

interface UseWallDrawingProps {
  anchorPoints: AnchorPoint[];
  stageScale: number;
  gridSize: number;
  onWallComplete: (wall: { start: Point; end: Point; color?: string }) => void;
  onError: (message: string) => void;
  wallColor?: string;
  snapToGrid: (point: Point) => Point;
}

type DrawingMode = "click" | "drag" | "detecting";

export const useWallDrawing = ({
  anchorPoints,
  stageScale,
  onWallComplete,
  onError,
  wallColor = "auto",
  snapToGrid,
}: UseWallDrawingProps) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [draftStart, setDraftStart] = useState<Point | null>(null);
  const [draftEnd, setDraftEnd] = useState<Point | null>(null);
  const [hoverAnchor, setHoverAnchor] = useState<AnchorPoint | null>(null);
  const [activeAnchor, setActiveAnchor] = useState<AnchorPoint | null>(null);
  const [drawingMode, setDrawingMode] = useState<DrawingMode>("detecting");
  const [isDragging, setIsDragging] = useState(false);
  const [mouseDownHandled, setMouseDownHandled] = useState(false);

  // snapToGrid is now passed as a prop for conditional grid snapping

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
      // If mouse down handler already handled this, ignore the click
      if (mouseDownHandled) {
        setMouseDownHandled(false); // Reset for next interaction
        return;
      }

      // start wall (only if not already drawing)
      if (!isDrawing) {
        setActiveAnchor(hoverAnchor ?? null);
        const start = hoverAnchor
          ? { x: hoverAnchor.x, y: hoverAnchor.y }
          : worldPointer;

        setIsDrawing(true);
        setDraftStart(snapToGrid(start));
        setDraftEnd(snapToGrid(start));
        setDrawingMode("click"); // Set to click mode since this is a click handler
        return;
      }

      // finish wall (only in click mode to avoid conflicts with drag mode)
      if (isDrawing && drawingMode === "click" && draftStart) {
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

        onWallComplete({
          start,
          end,
          color: wallColor !== "auto" ? wallColor : undefined,
        });

        setIsDrawing(false);
        setDraftStart(null);
        setDraftEnd(null);
        setHoverAnchor(null);
        setActiveAnchor(null);
        setDrawingMode("detecting");
      }
    },
    [
      mouseDownHandled,
      isDrawing,
      drawingMode,
      draftStart,
      hoverAnchor,
      snapToGrid,
      draftEnd,
      onWallComplete,
      wallColor,
      onError,
    ],
  );

  // Handle mouse down for drag mode detection
  const handleMouseDown = useCallback(
    (worldPointer: Point) => {
      if (isDrawing && drawingMode === "click") {
        // Already in click mode, let handleStageClick handle it
        return false;
      }

      if (!isDrawing) {
        // Start drawing detection
        setActiveAnchor(hoverAnchor ?? null);
        const start = hoverAnchor
          ? { x: hoverAnchor.x, y: hoverAnchor.y }
          : worldPointer;

        setIsDrawing(true);
        setDraftStart(snapToGrid(start));
        setDraftEnd(snapToGrid(start));
        setDrawingMode("detecting");
        setIsDragging(false);
        setMouseDownHandled(true); // Flag that mouse down handled this
        return true; // Indicate we're handling this
      }

      return false;
    },
    [isDrawing, drawingMode, hoverAnchor, snapToGrid],
  );

  // Handle mouse move during drag detection
  const handleMouseMove = useCallback(
    (worldPointer: Point) => {
      if (isDrawing && drawingMode === "detecting" && draftStart) {
        // Check if user has moved enough to trigger drag mode
        const dragThreshold = 5 / stageScale; // 5 pixels in world coordinates
        const distance = Math.hypot(
          worldPointer.x - draftStart.x,
          worldPointer.y - draftStart.y,
        );

        if (distance > dragThreshold) {
          setDrawingMode("drag");
          setIsDragging(true);
        }
      }

      // Continue with normal pointer move logic
      handlePointerMove(worldPointer);
    },
    [isDrawing, drawingMode, draftStart, stageScale, handlePointerMove],
  );

  const cancelDrawing = useCallback(() => {
    setIsDrawing(false);
    setDraftStart(null);
    setDraftEnd(null);
    setHoverAnchor(null);
    setActiveAnchor(null);
    setDrawingMode("detecting");
    setIsDragging(false);
    setMouseDownHandled(false);
  }, []);

  // Handle mouse up for drag mode
  const handleMouseUp = useCallback(
    (worldPointer: Point) => {
      if (isDrawing && drawingMode === "drag" && draftStart) {
        const endCandidate = hoverAnchor
          ? { x: hoverAnchor.x, y: hoverAnchor.y }
          : (draftEnd ?? worldPointer);

        const start = snapToGrid(draftStart);
        const end = snapToGrid(endCandidate);
        const lengthPx = Math.hypot(end.x - start.x, end.y - start.y);

        if (lengthPx === 0) {
          onError("Wall length cannot be 0.0 m.");
          cancelDrawing();
          return true;
        }

        onWallComplete({
          start,
          end,
          color: wallColor !== "auto" ? wallColor : undefined,
        });
        cancelDrawing();
        return true; // Indicate we handled this
      }

      if (isDrawing && drawingMode === "detecting") {
        // User released without dragging - switch to click mode
        setDrawingMode("click");
        setIsDragging(false);
        return false; // Let click handler take over
      }

      return false;
    },
    [
      isDrawing,
      drawingMode,
      draftStart,
      hoverAnchor,
      draftEnd,
      snapToGrid,
      onWallComplete,
      wallColor,
      cancelDrawing,
      onError,
    ],
  );

  const draftWall =
    isDrawing && draftStart && draftEnd
      ? { start: draftStart, end: draftEnd }
      : null;

  return {
    isDrawing,
    draftWall,
    hoverAnchor,
    drawingMode,
    isDragging,
    handlePointerMove,
    handleStageClick,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    cancelDrawing,
  };
};
