import { useCallback } from "react";
import type { KonvaEventObject } from "konva/lib/Node";
import type Konva from "konva";
import type { Point } from "../utils/types";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { useWallDrawing } from "../hooks/useWallDrawing";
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
}: MouseHandlersProps) => {
  // Mouse wheel zoom
  const handleWheel = useCallback(
    (e: KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const scaleBy = e.evt.deltaY > 0 ? 1 / SCALE_BY : SCALE_BY;
      const oldScale = stageScale;
      const newScale = Math.max(
        MIN_SCALE,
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
      // Only start panning if clicking on the stage itself (not on objects) and in select mode
      if (e.target !== e.target.getStage() || tool !== "select") return;

      const stage = stageRef.current;
      if (!stage) return;

      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      setIsPanning(true);
      setLastPanPoint(pointer);
    },
    [tool, stageRef, setIsPanning, setLastPanPoint],
  );

  const handleMouseMove = useCallback(
    (_e: KonvaEventObject<MouseEvent>) => {
      // Handle wall drawing pointer move
      if (tool === "wall") {
        const wp = getWorldPointer();
        if (!wp) return;
        wallDrawing.handlePointerMove(wp);
        return;
      }

      // Handle panning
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
      getWorldPointer,
      wallDrawing,
      isPanning,
      lastPanPoint,
      stageRef,
      setStagePos,
      setLastPanPoint,
    ],
  );

  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
    setLastPanPoint(null);
  }, [setIsPanning, setLastPanPoint]);

  return {
    handleWheel,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
};
