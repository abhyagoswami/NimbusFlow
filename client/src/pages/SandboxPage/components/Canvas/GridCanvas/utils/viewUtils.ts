import { useCallback } from "react";
import type { Point } from "./types";
import { DEFAULT_SCALE } from "./constants";

type ViewUtilsProps = {
  dim: { w: number; h: number };
  setStageScale: React.Dispatch<React.SetStateAction<number>>;
  setStagePos: React.Dispatch<React.SetStateAction<Point>>;
};

export const useViewUtils = ({
  dim,
  setStageScale,
  setStagePos,
}: ViewUtilsProps) => {
  // Reset view to center
  const resetView = useCallback(() => {
    if (!dim.w || !dim.h) return;
    setStageScale(DEFAULT_SCALE);
    setStagePos({
      x: dim.w / 2,
      y: dim.h / 2,
    });
  }, [dim.w, dim.h, setStageScale, setStagePos]);

  return { resetView };
};
