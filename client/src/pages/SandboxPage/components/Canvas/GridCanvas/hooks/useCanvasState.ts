import { useState, useLayoutEffect, useRef } from "react";
import type { Point } from "../utils/types";

export const useCanvasState = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 0, h: 0 });

  // stage transform (pan/zoom) - start centered
  const [stageScale, setStageScale] = useState(1);
  const [stagePos, setStagePos] = useState({ x: 0, y: 0 });

  // Panning state for manual drag panning
  const [isPanning, setIsPanning] = useState(false);
  const [lastPanPoint, setLastPanPoint] = useState<Point | null>(null);

  // container sizing
  useLayoutEffect(() => {
    if (!hostRef.current) return;
    const update = () => {
      if (!hostRef.current) return;
      setDim({
        w: hostRef.current.clientWidth,
        h: hostRef.current.clientHeight,
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(hostRef.current);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  // Center the stage on initial load
  useLayoutEffect(() => {
    if (dim.w > 0 && dim.h > 0 && stagePos.x === 0 && stagePos.y === 0) {
      setStagePos({
        x: dim.w / 2,
        y: dim.h / 2,
      });
    }
  }, [dim.w, dim.h, stagePos.x, stagePos.y]);

  return {
    hostRef,
    dim,
    stageScale,
    setStageScale,
    stagePos,
    setStagePos,
    isPanning,
    setIsPanning,
    lastPanPoint,
    setLastPanPoint,
  };
};
