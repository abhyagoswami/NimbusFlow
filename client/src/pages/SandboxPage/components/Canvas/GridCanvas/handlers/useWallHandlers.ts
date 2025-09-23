import { useCallback, useEffect } from "react";
import type { Wall } from "../layers/WallsLayer";
import type { useWallDrawing } from "../hooks/useWallDrawing";
import type { useWallEditing } from "../hooks/useWallEditing";

type WallHandlersProps = {
  wallDrawing: ReturnType<typeof useWallDrawing>;
  wallEditing: ReturnType<typeof useWallEditing>;
  setWalls: React.Dispatch<React.SetStateAction<Wall[]>>;
  wallColor: string;
};

export const useWallHandlers = ({
  wallDrawing,
  wallEditing,
  setWalls,
  wallColor,
}: WallHandlersProps) => {
  const handleDeleteLastWall = useCallback(() => {
    if (wallDrawing.isDrawing) return wallDrawing.cancelDrawing();

    setWalls((prev) => (prev.length ? prev.slice(0, -1) : prev));
  }, [wallDrawing, setWalls]);

  const startEditingWall = useCallback(
    (wall: Wall) => wallEditing.startEditingWall(wall),
    [wallEditing],
  );

  const commitEdit = useCallback(() => wallEditing.commitEdit(), [wallEditing]);

  // Wall color changing
  useEffect(() => {
    if (wallColor && wallColor !== "auto") {
      return setWalls((prevWalls) =>
        prevWalls.map((wall) => ({
          ...wall,
          color: wallColor,
        })),
      );
    }

    if (wallColor === "auto") {
      return setWalls((prevWalls) =>
        prevWalls.map((wall) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { color, ...wallWithoutColor } = wall as Wall & {
            color?: string;
          };
          return wallWithoutColor;
        }),
      );
    }
  }, [wallColor, setWalls]);

  return {
    handleDeleteLastWall,
    startEditingWall,
    commitEdit,
  };
};
