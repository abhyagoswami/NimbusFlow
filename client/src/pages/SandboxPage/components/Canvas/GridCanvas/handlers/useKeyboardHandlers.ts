import { useEffect, useCallback } from "react";
import type { useWallDrawing } from "../hooks/useWallDrawing";
import type { useWallEditing } from "../hooks/useWallEditing";
import type { useCopyPaste } from "../hooks/useCopyPaste";
import type { useTablePlacement } from "../hooks/useTablePlacement";
import type { Tool } from "@/pages/SandboxPage/types/Tool";

const KEYBOARD_EVENT_HANDLERS = {
  ESCAPE: "Escape",
  ENTER: "Enter",
  BACKSPACE: "Backspace",
  DELETE: "Delete",
  C: "c",
  V: "v",
};

type KeyboardHandlersProps = {
  wallDrawing: ReturnType<typeof useWallDrawing>;
  wallEditing: ReturnType<typeof useWallEditing>;
  copyPaste?: ReturnType<typeof useCopyPaste>;
  tablePlacement?: ReturnType<typeof useTablePlacement>;
  activeTableId?: string | null;
  currentTool: Tool;
  onToolChange: (tool: Tool) => void;
  selectedTableId?: string | null;
  selectedTextId?: string | null;
  onDeleteTable?: (tableId: string) => void;
  onDeleteText?: (textId: string) => void;
  onEditText?: (textId: string) => void;
  cancelAssign?: () => void;
  hasSelectedGuest?: boolean;
  selectedImageId?: string | null;
  onDeleteImage?: (imageId: string) => void;
};

export const useKeyboardHandlers = ({
  wallDrawing,
  wallEditing,
  copyPaste,
  tablePlacement,
  activeTableId,
  currentTool,
  onToolChange,
  selectedTableId,
  selectedTextId,
  onDeleteTable,
  onDeleteText,
  onEditText,
  cancelAssign,
  hasSelectedGuest,
  selectedImageId,
  onDeleteImage,
}: KeyboardHandlersProps) => {
  const cancelEdit = useCallback(() => {
    wallEditing.cancelEdit();
  }, [wallEditing]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === KEYBOARD_EVENT_HANDLERS.ESCAPE) {
        if (hasSelectedGuest && cancelAssign) {
          cancelAssign();
          return e.preventDefault();
        }

        if (wallDrawing.isDrawing) {
          wallDrawing.cancelDrawing();
          return e.preventDefault();
        }

        if (wallEditing.editingWallId) {
          cancelEdit();
          return e.preventDefault();
        }

        if (activeTableId && tablePlacement) {
          tablePlacement.cancelPlacement();
          onToolChange("select");
          return e.preventDefault();
        }

        if (currentTool !== "select") {
          onToolChange("select");
          return e.preventDefault();
        }
      }

      // Handle Enter key for text editing
      if (e.key === KEYBOARD_EVENT_HANDLERS.ENTER) {
        // Check if the user is currently typing in an input field or textarea
        const target = e.target as HTMLElement;
        const isEditingInput =
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable);

        if (
          !isEditingInput &&
          selectedTextId &&
          currentTool === "select" &&
          onEditText
        ) {
          onEditText(selectedTextId);
          e.preventDefault();
        }
      }

      // deletion handlers
      if (
        e.key === KEYBOARD_EVENT_HANDLERS.BACKSPACE ||
        e.key === KEYBOARD_EVENT_HANDLERS.DELETE
      ) {
        const target = e.target as HTMLElement;
        const isEditingInput =
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable);

        if (!isEditingInput) {
          if (hasSelectedGuest && cancelAssign) {
            cancelAssign();
            return e.preventDefault();
          }

          if (selectedTableId && currentTool === "select" && onDeleteTable) {
            onDeleteTable(selectedTableId);
            return e.preventDefault();
          }

          if (selectedTextId && currentTool === "select" && onDeleteText) {
            onDeleteText(selectedTextId);
            return e.preventDefault();
          }

          if (selectedImageId && currentTool === "image" && onDeleteImage) {
            onDeleteImage(selectedImageId);
            return e.preventDefault();
          }
        }
      }

      if (copyPaste && (e.metaKey || e.ctrlKey)) {
        if (e.key === KEYBOARD_EVENT_HANDLERS.C) {
          e.preventDefault();
          copyPaste.copyTable();
        } else if (e.key === KEYBOARD_EVENT_HANDLERS.V) {
          e.preventDefault();
          copyPaste.pasteTable();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    wallDrawing,
    wallEditing.editingWallId,
    cancelEdit,
    copyPaste,
    tablePlacement,
    activeTableId,
    currentTool,
    onToolChange,
    selectedTableId,
    onDeleteTable,
    cancelAssign,
    hasSelectedGuest,
    selectedImageId,
    onDeleteImage,
    selectedTextId,
    onEditText,
    onDeleteText,
  ]);

  return { cancelEdit };
};
