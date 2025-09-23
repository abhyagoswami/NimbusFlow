import { useState, useLayoutEffect, useRef } from "react";
import type { Point } from "../utils/types";
import { DEFAULT_SCALE } from "../utils/constants";

export const useCanvasState = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 0, h: 0 });

  // pan/zoom
  const [stageScale, setStageScale] = useState(DEFAULT_SCALE);
  const [stagePos, setStagePos] = useState({ x: 0, y: 0 });

  // detecting panning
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

  // centering the initial stage
  useLayoutEffect(() => {
    const withinBounds =
      dim.w > 0 && dim.h > 0 && stagePos.x === 0 && stagePos.y === 0;

    if (withinBounds)
      setStagePos({
        x: dim.w / 2,
        y: dim.h / 2,
      });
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
