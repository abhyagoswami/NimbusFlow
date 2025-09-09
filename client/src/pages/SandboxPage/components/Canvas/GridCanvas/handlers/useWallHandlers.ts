import { useCallback } from "react";
import type { Wall } from "../WallsLayer";
import type { useWallDrawing } from "../hooks/useWallDrawing";
import type { useWallEditing } from "../hooks/useWallEditing";

type WallHandlersProps = {
  wallDrawing: ReturnType<typeof useWallDrawing>;
  wallEditing: ReturnType<typeof useWallEditing>;
  setWalls: React.Dispatch<React.SetStateAction<Wall[]>>;
};

export const useWallHandlers = ({
  wallDrawing,
  wallEditing,
  setWalls,
}: WallHandlersProps) => {
  const handleDeleteLastWall = useCallback(() => {
    if (wallDrawing.isDrawing) {
      wallDrawing.cancelDrawing();
      return;
    }
    setWalls((prev) => (prev.length ? prev.slice(0, -1) : prev));
  }, [wallDrawing, setWalls]);

  // Wall editing handlers (delegated to hook)
  const startEditingWall = useCallback(
    (wall: Wall) => {
      wallEditing.startEditingWall(wall);
    },
    [wallEditing],
  );

  const commitEdit = useCallback(() => {
    wallEditing.commitEdit();
  }, [wallEditing]);

  return {
    handleDeleteLastWall,
    startEditingWall,
    commitEdit,
  };
};
