import { useCallback } from "react";
import type { KonvaEventObject } from "konva/lib/Node";
import type Konva from "konva";
import type { Point } from "../utils/types";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { useWallDrawing } from "../hooks/useWallDrawing";
import type { useTablePlacement } from "../hooks/useTablePlacement";
import type { useTextPlacement } from "../hooks/useTextPlacement";
import { MIN_SCALE, MAX_SCALE, SCALE_BY } from "../utils/constants";

type MouseHandlersProps = {
  stageRef: React.RefObject<Konva.Stage | null>;
  tool: Tool;
  stageScale: number;
  setStageScale: React.Dispatch<React.SetStateAction<number>>;
  stagePos: Point;
  setStagePos: React.Dispatch<React.SetStateAction<Point>>;
  isPanning: boolean;
  setIsPanning: React.Dispatch<React.SetStateAction<boolean>>;
  lastPanPoint: Point | null;
  setLastPanPoint: React.Dispatch<React.SetStateAction<Point | null>>;
  getWorldPointer: () => Point | null;
  wallDrawing: ReturnType<typeof useWallDrawing>;
  tablePlacement: ReturnType<typeof useTablePlacement>;
  textPlacement: ReturnType<typeof useTextPlacement>;
};

export const useMouseHandlers = ({
  stageRef,
  tool,
  stageScale,
  setStageScale,
  stagePos,
  setStagePos,
  isPanning,
  setIsPanning,
  lastPanPoint,
  setLastPanPoint,
  getWorldPointer,
  wallDrawing,
  tablePlacement,
  textPlacement,
}: MouseHandlersProps) => {
  const handleWheel = useCallback(
    (e: KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const zoomingOut = e.evt.deltaY > 0;
      const scaleBy = zoomingOut ? 1 / SCALE_BY : SCALE_BY;
      const oldScale = stageScale;
      const newScale = Math.max(
        MIN_SCALE, // don't go below min scale!
        Math.min(MAX_SCALE, oldScale * scaleBy),
      );

      if (newScale === oldScale) return;

      const mousePointTo = {
        x: (pointer.x - stagePos.x) / oldScale,
        y: (pointer.y - stagePos.y) / oldScale,
      };

      const newPos = {
        x: pointer.x - mousePointTo.x * newScale,
        y: pointer.y - mousePointTo.y * newScale,
      };

      setStageScale(newScale);
      setStagePos(newPos);
    },
    [stageRef, stageScale, stagePos, setStageScale, setStagePos],
  );

  // Handle panning with mouse drag on empty stage
  const handleMouseDown = useCallback(
    (e: KonvaEventObject<MouseEvent>) => {
      if (e.target !== e.target.getStage()) return;
      const tryHandleToolMouseDown = (
        desiredTool: Tool,
        toolHandler:
          | typeof wallDrawing
          | typeof tablePlacement
          | typeof textPlacement,
      ) => {
        if (tool !== desiredTool) return false;
        const wp = getWorldPointer();
        return !wp ? false : toolHandler.handleMouseDown(wp);
      };
      if (
        tryHandleToolMouseDown("wall", wallDrawing) ||
        tryHandleToolMouseDown("table", tablePlacement) ||
        tryHandleToolMouseDown("text", textPlacement)
      )
        return;

      // defensive check, nothing to do here.
      if (e.target !== e.target.getStage() || tool !== "select") return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      setIsPanning(true);
      setLastPanPoint(pointer);
    },
    [
      tool,
      stageRef,
      setIsPanning,
      setLastPanPoint,
      getWorldPointer,
      wallDrawing,
      tablePlacement,
      textPlacement,
    ],
  );

  const handleMouseMove = useCallback(
    (_e: KonvaEventObject<MouseEvent>) => {
      const tryHandleToolMouseMove = (
        desiredTool: Tool,
        toolHandler:
          | typeof wallDrawing
          | typeof tablePlacement
          | typeof textPlacement,
      ) => {
        if (tool !== desiredTool) return false;
        const wp = getWorldPointer();
        return !wp ? false : toolHandler.handleMouseMove(wp);
      };
      if (
        tryHandleToolMouseMove("wall", wallDrawing) ||
        tryHandleToolMouseMove("table", tablePlacement) ||
        tryHandleToolMouseMove("text", textPlacement)
      )
        return;

      if (!isPanning || !lastPanPoint) return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const dx = pointer.x - lastPanPoint.x;
      const dy = pointer.y - lastPanPoint.y;

      setStagePos((prev) => ({
        x: prev.x + dx,
        y: prev.y + dy,
      }));

      setLastPanPoint(pointer);
    },
    [
      tool,
      isPanning,
      lastPanPoint,
      stageRef,
      setStagePos,
      setLastPanPoint,
      getWorldPointer,
      wallDrawing,
      tablePlacement,
      textPlacement,
    ],
  );

  const handleMouseUp = useCallback(
    (_e: KonvaEventObject<MouseEvent>) => {
      const tryHandleToolMouseUp = (
        desiredTool: Tool,
        toolHandler:
          | typeof wallDrawing
          | typeof tablePlacement
          | typeof textPlacement,
      ) => {
        if (tool !== desiredTool) return false;
        const wp = getWorldPointer();
        return !wp ? false : toolHandler.handleMouseUp(wp);
      };

      if (
        tryHandleToolMouseUp("wall", wallDrawing) ||
        tryHandleToolMouseUp("table", tablePlacement) ||
        tryHandleToolMouseUp("text", textPlacement)
      )
        return;

      setIsPanning(false);
      setLastPanPoint(null);
    },
    [
      tool,
      setIsPanning,
      setLastPanPoint,
      getWorldPointer,
      wallDrawing,
      tablePlacement,
      textPlacement,
    ],
  );

  return {
    handleWheel,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
};
