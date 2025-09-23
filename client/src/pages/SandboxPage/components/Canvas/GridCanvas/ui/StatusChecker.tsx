import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { Mode } from "@/types/Mode";
import { cn } from "@/lib/utils";

// Utility to get the correct modifier key for the user's platform
const getModifierKey = () => {
  // Check if user is on Mac (includes macOS, iOS, iPadOS)
  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad|iPod/.test(navigator.userAgent);
  return isMac ? "⌘" : "Ctrl";
};

export type StatusCheckerProps = {
  tool: Tool;
  className?: string;
  drawingMode?: "click" | "drag" | "detecting";
  activeTableId?: string | null;
  isPlacingTable?: boolean;
  selectedTableId?: string | null;
  selectedTextId?: string | null;
  mode?: Mode;
  selectedGuestName?: string | null;
  selectedImageId?: string | null;
};

export const StatusChecker: React.FC<StatusCheckerProps> = ({
  tool,
  className,
  drawingMode,
  activeTableId,
  selectedTableId,
  selectedTextId,
  mode,
  selectedGuestName,
  selectedImageId,
  // isPlacingTable,
}) => {
  const modifierKey = getModifierKey();
  // Check if we're in an active drawing/placement state
  const isDrawingWall =
    tool === "wall" && drawingMode && drawingMode !== "detecting";
  const isPlacingTableActive =
    activeTableId !== null && activeTableId !== undefined;
  const hasSelectedTable =
    tool === "select" &&
    selectedTableId !== null &&
    selectedTableId !== undefined;
  const hasSelectedText =
    tool === "select" &&
    selectedTextId !== null &&
    selectedTextId !== undefined;
  const isAssigningGuest =
    mode === "assign" &&
    selectedGuestName !== null &&
    selectedGuestName !== undefined;
  const hasSelectedImage =
    tool === "image" &&
    selectedImageId !== null &&
    selectedImageId !== undefined;

  // Only render when actively drawing walls, placing tables, have a selected table/text, assigning guest, or have selected image
  if (
    !isDrawingWall &&
    !isPlacingTableActive &&
    !hasSelectedTable &&
    !hasSelectedText &&
    !isAssigningGuest &&
    !hasSelectedImage
  ) {
    return null;
  }

  // Determine the status message and styling
  let statusMessage = "";
  let statusColor = "";
  let bgColor = "";

  if (isAssigningGuest) {
    statusMessage = `Assigning ${selectedGuestName} — click a table`;
    statusColor = "bg-green-500";
    bgColor = "bg-black/10 dark:bg-white/10";
  } else if (isDrawingWall) {
    statusMessage = drawingMode === "drag" ? "Drag to draw" : "Click to draw";
    statusColor = drawingMode === "drag" ? "bg-green-500" : "bg-blue-500";
    bgColor = "bg-black/10 dark:bg-white/10";
  } else if (isPlacingTableActive) {
    statusMessage = "Click to place table";
    statusColor = "bg-orange-500";
    bgColor = "bg-black/10 dark:bg-white/10";
  } else if (hasSelectedTable) {
    statusMessage = "Table selected";
    statusColor = "bg-purple-500";
    bgColor = "bg-black/10 dark:bg-white/10";
  } else if (hasSelectedText) {
    statusMessage = "Text selected";
    statusColor = "bg-indigo-500";
    bgColor = "bg-black/10 dark:bg-white/10";
  } else if (hasSelectedImage) {
    statusMessage = "Image selected";
    statusColor = "bg-cyan-500";
    bgColor = "bg-black/10 dark:bg-white/10";
  }

  return (
    <div className={cn("z-10 pointer-events-auto space-y-1", className)}>
      {/* Main status indicator */}
      <div
        className={`flex items-center gap-2 rounded-lg ${bgColor} px-2 py-1 text-xs backdrop-blur-sm`}
      >
        <div className={`size-2 rounded-full ${statusColor}`} />
        <span className="font-medium">{statusMessage}</span>
      </div>

      {/* Action hints */}
      {isAssigningGuest ? (
        // Cancel assignment hint
        <div className="flex items-center gap-2 rounded-lg bg-destructive/20 border border-destructive/40 px-2 py-1 text-xs backdrop-blur-sm">
          <div className="size-1.5 rounded-full bg-destructive animate-pulse" />
          <span className="font-medium text-destructive-foreground">
            Press{" "}
            <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
              ESC
            </kbd>{" "}
            or{" "}
            <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
              ⌫
            </kbd>{" "}
            to cancel assignment
          </span>
        </div>
      ) : hasSelectedTable ? (
        <>
          {/* Copy/paste hint for selected table */}
          <div className="flex items-center gap-2 rounded-lg bg-blue/20 border border-blue/40 px-2 py-1 text-xs backdrop-blur-sm">
            <div className="size-1.5 rounded-full bg-blue-500" />
            <span className="font-medium text-blue-foreground">
              <kbd className="px-1 py-0.5 text-xs font-semibold bg-blue/30 rounded">
                {modifierKey}C
              </kbd>{" "}
              to copy,{" "}
              <kbd className="px-1 py-0.5 text-xs font-semibold bg-blue/30 rounded">
                {modifierKey}V
              </kbd>{" "}
              to paste
            </span>
          </div>
          {/* Delete hint for selected table */}
          <div className="flex items-center gap-2 rounded-lg bg-destructive/20 border border-destructive/40 px-2 py-1 text-xs backdrop-blur-sm">
            <div className="size-1.5 rounded-full bg-destructive animate-pulse" />
            <span className="font-medium text-destructive-foreground">
              Press{" "}
              <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
                DELETE
              </kbd>{" "}
              or{" "}
              <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
                ⌫
              </kbd>{" "}
              to delete
            </span>
          </div>
        </>
      ) : hasSelectedText ? (
        <>
          {/* Edit hint for selected text */}
          <div className="flex items-center gap-2 rounded-lg bg-blue/20 border border-blue/40 px-2 py-1 text-xs backdrop-blur-sm">
            <div className="size-1.5 rounded-full bg-blue-500" />
            <span className="font-medium text-blue-foreground">
              Double-click or press{" "}
              <kbd className="px-1 py-0.5 text-xs font-semibold bg-blue/30 rounded">
                ENTER
              </kbd>{" "}
              to edit text
            </span>
          </div>
          {/* Delete hint for selected text */}
          <div className="flex items-center gap-2 rounded-lg bg-destructive/20 border border-destructive/40 px-2 py-1 text-xs backdrop-blur-sm">
            <div className="size-1.5 rounded-full bg-destructive animate-pulse" />
            <span className="font-medium text-destructive-foreground">
              Press{" "}
              <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
                DELETE
              </kbd>{" "}
              or{" "}
              <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
                ⌫
              </kbd>{" "}
              to delete text
            </span>
          </div>
        </>
      ) : hasSelectedImage ? (
        // Delete hint for selected image
        <div className="flex items-center gap-2 rounded-lg bg-destructive/20 border border-destructive/40 px-2 py-1 text-xs backdrop-blur-sm">
          <div className="size-1.5 rounded-full bg-destructive animate-pulse" />
          <span className="font-medium text-destructive-foreground">
            Press{" "}
            <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
              DELETE
            </kbd>{" "}
            or{" "}
            <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
              ⌫
            </kbd>{" "}
            to remove image
          </span>
        </div>
      ) : (
        // Escape key hint for other actions
        <div className="flex items-center gap-2 rounded-lg bg-destructive/20 border border-destructive/40 px-2 py-1 text-xs backdrop-blur-sm">
          <div className="size-1.5 rounded-full bg-destructive animate-pulse" />
          <span className="font-medium text-destructive-foreground">
            Press{" "}
            <kbd className="px-1 py-0.5 text-xs font-semibold bg-destructive/30 rounded">
              ESC
            </kbd>{" "}
            to cancel
          </span>
        </div>
      )}
    </div>
  );
};
