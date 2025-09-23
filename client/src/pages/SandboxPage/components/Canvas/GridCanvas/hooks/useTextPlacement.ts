import { useState, useCallback } from "react";
import type { Text } from "@/types/Konva";
import type { Point } from "../layers/WallsLayer";
import type { Tool } from "@/pages/SandboxPage/types/Tool";

interface UseTextPlacementProps {
  tool: string;
  onTextCreate: (text: Omit<Text, "id">) => void;
  onError: (message: string) => void;
  snapToGrid: (point: Point) => Point;
  theme: "light" | "dark";
  onToolChange: (tool: Tool) => void;
  onStartEditing: (textId: string) => void;
}

export const useTextPlacement = ({
  tool,
  onTextCreate,
  onError,
  snapToGrid,
  theme,
}: UseTextPlacementProps) => {
  const DEFAULT_FILL = theme === "dark" ? "#ffffff" : "#000000";
  const DEFAULT_FONT_FAMILY = "Arial";
  const DEFAULT_FONT_SIZE = 16;
  const DEFAULT_WIDTH = 200;
  const DEFAULT_HEIGHT = 50;
  const [isPlacingText, setIsPlacingText] = useState(false);

  const handleStageClick = useCallback(
    (worldPointer: Point) => {
      if (tool !== "text") return false; // DEFENSIVE CHECK

      try {
        const pos = snapToGrid(worldPointer);

        const newText: Omit<Text, "id"> = {
          x: pos.x,
          y: pos.y,
          text: "Type your text here",
          fontSize: DEFAULT_FONT_SIZE,
          fontFamily: DEFAULT_FONT_FAMILY,
          fill: DEFAULT_FILL,
          rotation: 0,
          width: DEFAULT_WIDTH,
          height: DEFAULT_HEIGHT,
        };

        onTextCreate(newText);
        return true;
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        onError("Failed to create text element");
        return false;
      }
    },
    [
      tool,
      snapToGrid,
      onTextCreate,
      onError,
      DEFAULT_FILL,
      DEFAULT_FONT_FAMILY,
      DEFAULT_FONT_SIZE,
      DEFAULT_WIDTH,
      DEFAULT_HEIGHT,
    ],
  );

  const handleMouseDown = useCallback(
    (_worldPointer: Point) => {
      if (tool !== "text") return false;
      setIsPlacingText(true);
      return false;
    },
    [tool],
  );

  const handleMouseUp = useCallback(
    (_worldPointer: Point) => {
      if (tool !== "text") return false;
      setIsPlacingText(false);
      return false;
    },
    [tool],
  );

  const handleMouseMove = useCallback((_worldPointer: Point) => {
    // TODO: Maybe implement preview?
    return false;
  }, []);

  return {
    isPlacingText,
    handleStageClick,
    handleMouseDown,
    handleMouseUp,
    handleMouseMove,
  };
};
