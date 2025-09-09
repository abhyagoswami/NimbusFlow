"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Guest } from "@/types/Guest";

type Assignment = {
  guestId: string;
  tableId: string;
  seatIndex?: number;
};

type SeatingState = {
  // current “picked” guest waiting to be dropped on a table
  selectedGuest: Guest | null;

  // assignments keyed by guestId
  assignments: Record<string, Assignment>;

  // actions
  startAssign: (guest: Guest) => void;
  cancelAssign: () => void;
  dropOnTable: (tableId: string) => void;
  unassign: (guestId: string) => void;

  // helpers
  isAssigned: (guestId: string) => boolean;
  getGuestsOnTable: (tableId: string) => Guest[];

  guests: Guest[];
};

const SeatingContext = createContext<SeatingState | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useSeating = () => {
  const ctx = useContext(SeatingContext);
  if (!ctx) throw new Error("useSeating must be used within SeatingProvider");
  return ctx;
};

export const SeatingProvider: React.FC<{
  eventId: string;
  guests: Guest[];
  children: React.ReactNode;
}> = ({ eventId, guests, children }) => {
  const storageKey = `assignments:${eventId}`;
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null);
  const [assignments, setAssignments] = useState<Record<string, Assignment>>(
    {},
  );

  // load persisted assignments
  useEffect(() => {
    const raw = localStorage.getItem(storageKey);
    if (raw) setAssignments(JSON.parse(raw));
  }, [storageKey]);

  // persist on change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(assignments));
  }, [storageKey, assignments]);

  const startAssign = useCallback((g: Guest) => setSelectedGuest(g), []);
  const cancelAssign = useCallback(() => setSelectedGuest(null), []);

  const dropOnTable = useCallback(
    (tableId: string) => {
      if (!selectedGuest) return;
      setAssignments((prev) => ({
        ...prev,
        [selectedGuest.id]: { guestId: selectedGuest.id, tableId },
      }));
      setSelectedGuest(null);
    },
    [selectedGuest],
  );

  const unassign = useCallback((guestId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[guestId];
      return next;
    });
  }, []);

  const isAssigned = useCallback(
    (guestId: string) => !!assignments[guestId],
    [assignments],
  );

  const getGuestsOnTable = useCallback(
    (tableId: string) => {
      const byId = new Map(guests.map((g) => [g.id, g]));
      const ids = Object.values(assignments)
        .filter((a) => a.tableId === tableId)
        .map((a) => a.guestId);
      return ids.map((id) => byId.get(id)).filter(Boolean) as Guest[];
    },
    [assignments, guests],
  );

  const value = useMemo(
    () => ({
      selectedGuest,
      assignments,
      startAssign,
      cancelAssign,
      dropOnTable,
      unassign,
      isAssigned,
      getGuestsOnTable,
      guests,
    }),
    [
      selectedGuest,
      assignments,
      startAssign,
      cancelAssign,
      dropOnTable,
      unassign,
      isAssigned,
      getGuestsOnTable,
      guests,
    ],
  );

  return (
    <SeatingContext.Provider value={value}>{children}</SeatingContext.Provider>
  );
};
