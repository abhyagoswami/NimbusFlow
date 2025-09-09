import { useEffect, useCallback } from "react";
import type { useWallDrawing } from "../hooks/useWallDrawing";
import type { useWallEditing } from "../hooks/useWallEditing";

type KeyboardHandlersProps = {
  wallDrawing: ReturnType<typeof useWallDrawing>;
  wallEditing: ReturnType<typeof useWallEditing>;
};

export const useKeyboardHandlers = ({
  wallDrawing,
  wallEditing,
}: KeyboardHandlersProps) => {
  const cancelEdit = useCallback(() => {
    wallEditing.cancelEdit();
  }, [wallEditing]);

  // Keyboard event handling for escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (wallDrawing.isDrawing) {
          wallDrawing.cancelDrawing();
          e.preventDefault();
        }
        if (wallEditing.editingWallId) {
          cancelEdit();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [wallDrawing, wallEditing.editingWallId, cancelEdit]);

  return { cancelEdit };
};
