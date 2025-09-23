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
import { toast } from "sonner";

type Assignment = {
  guestId: string;
  tableId: string;
  seatIndex?: number;
};

type SeatingState = {
  // current "picked" guest waiting to be dropped on a table
  selectedGuest: Guest | null;

  // assignments keyed by guestId
  assignments: Record<string, Assignment>;

  // table highlighting
  highlightTable: ((tableId: string) => void) | null;
  setHighlightTable: (fn: ((tableId: string) => void) | null) => void;

  // actions
  startAssign: (guest: Guest) => void;
  cancelAssign: () => void;
  dropOnTable: (tableId: string, tableCapacity?: number) => void;
  unassign: (guestId: string) => void;
  unassignAllFromTable: (tableId: string) => void;

  // helpers
  isAssigned: (guestId: string) => boolean;
  getGuestsOnTable: (tableId: string) => Guest[];
  getAssignedGuests: () => Guest[];
  getUnassignedGuests: () => Guest[];
  isTableFull: (tableId: string, tableCapacity: number) => boolean;
  getTableAvailability: (
    tableId: string,
    tableCapacity: number,
  ) => "available" | "full";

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
  const [highlightTable, setHighlightTable] = useState<
    ((tableId: string) => void) | null
  >(null);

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
    (tableId: string, tableCapacity?: number) => {
      if (!selectedGuest) return;

      // Check table capacity if provided
      if (tableCapacity !== undefined) {
        const currentGuestsCount = Object.values(assignments).filter(
          (a) => a.tableId === tableId,
        ).length;

        if (currentGuestsCount >= tableCapacity) {
          toast.error(`Table is full!`);
          return;
        }
      }

      setAssignments((prev) => ({
        ...prev,
        [selectedGuest.id]: { guestId: selectedGuest.id, tableId },
      }));

      // Show success message
      toast.success(`${selectedGuest.name} assigned to table successfully!`);
      setSelectedGuest(null);
    },
    [selectedGuest, assignments],
  );

  const unassign = useCallback((guestId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[guestId];
      return next;
    });
  }, []);

  const unassignAllFromTable = useCallback((tableId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      // Remove all assignments for the given table
      Object.keys(next).forEach((guestId) => {
        if (next[guestId]?.tableId === tableId) {
          delete next[guestId];
        }
      });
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

  const getAssignedGuests = useCallback(() => {
    const byId = new Map(guests.map((g) => [g.id, g]));
    const ids = Object.keys(assignments);
    return ids.map((id) => byId.get(id)).filter(Boolean) as Guest[];
  }, [assignments, guests]);

  const getUnassignedGuests = useCallback(() => {
    return guests.filter((g) => !isAssigned(g.id));
  }, [guests, isAssigned]);

  const isTableFull = useCallback(
    (tableId: string, tableCapacity: number) => {
      const currentGuestsCount = Object.values(assignments).filter(
        (a) => a.tableId === tableId,
      ).length;
      return currentGuestsCount >= tableCapacity;
    },
    [assignments],
  );

  const getTableAvailability = useCallback(
    (tableId: string, tableCapacity: number) => {
      return isTableFull(tableId, tableCapacity) ? "full" : "available";
    },
    [isTableFull],
  );

  const value = useMemo(
    () => ({
      selectedGuest,
      assignments,
      highlightTable,
      setHighlightTable,
      startAssign,
      cancelAssign,
      dropOnTable,
      unassign,
      unassignAllFromTable,
      isAssigned,
      getGuestsOnTable,
      getAssignedGuests,
      getUnassignedGuests,
      isTableFull,
      getTableAvailability,
      guests,
    }),
    [
      selectedGuest,
      assignments,
      highlightTable,
      setHighlightTable,
      startAssign,
      cancelAssign,
      dropOnTable,
      unassign,
      unassignAllFromTable,
      isAssigned,
      getGuestsOnTable,
      getAssignedGuests,
      getUnassignedGuests,
      isTableFull,
      getTableAvailability,
      guests,
    ],
  );

  return (
    <SeatingContext.Provider value={value}>{children}</SeatingContext.Provider>
  );
};
