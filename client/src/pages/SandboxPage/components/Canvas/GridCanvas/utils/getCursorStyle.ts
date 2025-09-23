import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { Mode } from "@/types/Mode";

// Get cursor style based on current tool, mode, and state
export const getCursorStyle = (
  isPanning: boolean,
  tool: Tool,
  mode?: Mode,
  hasSelectedGuest?: boolean,
) => {
  if (isPanning) return "cursor-panning";

  // Assign mode with selected guest overrides all design tools
  if (mode === "assign" && hasSelectedGuest) {
    return "cursor-assign-mode";
  }

  switch (tool) {
    case "select":
      return "cursor-tool-select";
    case "wall":
      return "cursor-tool-wall";
    case "table":
      return "cursor-tool-table";
    case "image":
      return "cursor-tool-image";
    case "erase":
      return "cursor-tool-erase";
    case "text":
      return "cursor-tool-text";
    default:
      return "cursor-default";
  }
};
