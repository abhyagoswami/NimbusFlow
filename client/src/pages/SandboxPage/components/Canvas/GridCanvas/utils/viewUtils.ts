import { useCallback } from "react";
import type { Point } from "./types";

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
    setStageScale(1);
    setStagePos({
      x: dim.w / 2,
      y: dim.h / 2,
    });
  }, [dim.w, dim.h, setStageScale, setStagePos]);

  return { resetView };
};
