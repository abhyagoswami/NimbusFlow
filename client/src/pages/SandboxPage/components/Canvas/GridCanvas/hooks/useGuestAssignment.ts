import { useState, useCallback, useEffect, useRef } from "react";
import type { Mode } from "@/types/Mode";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { Table } from "@/types/Konva";
import type { Guest } from "@/types/Guest";
import type Konva from "konva";

interface UseGuestAssignmentProps {
  mode: Mode;
  tool: Tool;
  selectedGuest: Guest | null;
  selectedTableId: string | null;
  tables: Table[];
  getGuestsOnTable: (tableId: string) => Guest[];
  worldToScreen: (pt: { x: number; y: number }) => { x: number; y: number };
  stageRef: React.RefObject<Konva.Stage | null>;
}

export const useGuestAssignment = ({
  mode,
  tool,
  selectedGuest,
  selectedTableId,
  tables,
  getGuestsOnTable,
  worldToScreen,
  stageRef,
}: UseGuestAssignmentProps) => {
  const [guestPopupPosition, setGuestPopupPosition] = useState({ x: 0, y: 0 });
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const wasManuallyClosedRef = useRef<string | null>(null); // which table's popup manually closed

  const shouldShowPopup =
    isPopupVisible &&
    selectedTableId &&
    ((mode === "design" && tool === "select") ||
      (mode === "assign" && !selectedGuest)) &&
    getGuestsOnTable(selectedTableId).length;

  const assignedGuests = selectedTableId
    ? getGuestsOnTable(selectedTableId)
    : [];

  const updatePopupPosition = useCallback(
    // dynamically update the popup position
    (tableId: string) => {
      if (
        !(
          (mode === "design" && tool === "select") ||
          (mode === "assign" && !selectedGuest)
        )
      ) {
        return;
      }

      const assignedGuests = getGuestsOnTable(tableId);
      if (assignedGuests.length === 0) {
        return;
      }

      const table = tables.find((t) => t.id === tableId);
      // Get the table position and convert to screen coordinates
      if (table && stageRef.current) {
        const screenPos = worldToScreen({ x: table.x, y: table.y });

        // Get the stage container's position relative to the viewport
        const stageContainer = stageRef.current.container();
        const containerRect = stageContainer.getBoundingClientRect();

        // Adjust screen position relative to the container
        const adjustedPos = {
          x: screenPos.x + containerRect.left,
          y: screenPos.y + containerRect.top,
        };

        setGuestPopupPosition(adjustedPos);
      }
    },
    [
      mode,
      tool,
      selectedGuest,
      getGuestsOnTable,
      tables,
      worldToScreen,
      stageRef,
    ],
  );

  useEffect(() => {
    if (!selectedTableId) {
      setIsPopupVisible(false);
      wasManuallyClosedRef.current = null;
      return;
    }
    const hasGuests = getGuestsOnTable(selectedTableId).length > 0;
    const shouldShow =
      ((mode === "design" && tool === "select") ||
        (mode === "assign" && !selectedGuest)) &&
      hasGuests &&
      wasManuallyClosedRef.current !== selectedTableId;

    if (shouldShow) updatePopupPosition(selectedTableId);
    setIsPopupVisible(shouldShow);
  }, [
    selectedTableId,
    mode,
    tool,
    selectedGuest,
    getGuestsOnTable,
    updatePopupPosition,
  ]);

  // Update popup position when tables change (but don't affect visibility)
  useEffect(() => {
    if (isPopupVisible && selectedTableId) {
      updatePopupPosition(selectedTableId);
    }
  }, [tables, isPopupVisible, selectedTableId, updatePopupPosition]);

  // Close popup handler that doesn't affect table selection
  const closePopup = useCallback(() => {
    setIsPopupVisible(false);
    // Mark this table as manually closed so popup doesn't reappear during transforms
    if (selectedTableId) {
      wasManuallyClosedRef.current = selectedTableId;
    }
  }, [selectedTableId]);

  return {
    shouldShowPopup,
    assignedGuests,
    guestPopupPosition,
    updatePopupPosition,
    closePopup,
  };
};
