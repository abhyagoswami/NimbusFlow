import React, { useState } from "react";
import type { Guest } from "@/types/Guest";
import { AssignedGuestsPopup } from "./AssignedGuestsPopup";
import { GuestInfoModal } from "../modals/GuestInfoModal";

interface GuestPopupRendererProps {
  shouldShow: boolean;
  guests: Guest[];
  tableId: string | null;
  position: { x: number; y: number };
  onUnassignGuest: (guestId: string) => void;
  onClose: () => void;
}

export const GuestPopupRenderer: React.FC<GuestPopupRendererProps> = ({
  shouldShow,
  guests,
  tableId,
  position,
  onUnassignGuest,
  onClose,
}) => {
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [isGuestInfoOpen, setIsGuestInfoOpen] = useState(false);

  const handleViewGuestInfo = (guest: Guest) => {
    setSelectedGuest(guest);
    setIsGuestInfoOpen(true);
  };

  const handleCloseGuestInfo = () => {
    setIsGuestInfoOpen(false);
    setSelectedGuest(null);
  };

  if (!shouldShow || !tableId || guests.length === 0) {
    return null;
  }

  return (
    <>
      <AssignedGuestsPopup
        guests={guests}
        tableId={tableId}
        position={position}
        onUnassignGuest={onUnassignGuest}
        onViewGuestInfo={handleViewGuestInfo}
        onClose={onClose}
      />

      {selectedGuest && (
        <GuestInfoModal
          guest={selectedGuest}
          isOpen={isGuestInfoOpen}
          onClose={handleCloseGuestInfo}
          position={position}
        />
      )}
    </>
  );
};
