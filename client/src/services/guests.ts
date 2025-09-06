import { shouldUseStaticData } from "@/config";
import { guestsApi } from "@/api/guests";
import type { Guest } from "@/types/Guest";

// Import static data
import staticGuestsData from "@/data/guests.json";

export const guestsService = {
  getGuests: async (): Promise<Guest[]> => {
    if (shouldUseStaticData()) {
      console.log("📁 Using static guests data");
      // Simulate API delay for realistic behavior
      await new Promise((resolve) => setTimeout(resolve, 500));
      return staticGuestsData as Guest[];
    }

    console.log("🌐 Fetching guests from API");
    return guestsApi.getGuests();
  },

  getGuest: async (id: string): Promise<Guest> => {
    if (shouldUseStaticData()) {
      console.log(`📁 Using static guest data for ID: ${id}`);
      await new Promise((resolve) => setTimeout(resolve, 300));

      const guest = (staticGuestsData as Guest[]).find((g) => g.id === id);
      if (!guest) {
        throw new Error(`Guest with ID ${id} not found in static data`);
      }
      return guest;
    }

    console.log(`🌐 Fetching guest ${id} from API`);
    return guestsApi.getGuest(id);
  },

  getGuestsByEvent: async (eventId: string): Promise<Guest[]> => {
    if (shouldUseStaticData()) {
      console.log(`📁 Using static guests data for event: ${eventId}`);
      await new Promise((resolve) => setTimeout(resolve, 400));

      // Filter static data by event_id
      const eventGuests = (staticGuestsData as Guest[]).filter(
        (g) => g.event_id === eventId,
      );
      return eventGuests;
    }

    console.log(`🌐 Fetching guests for event ${eventId} from API`);
    return guestsApi.getGuestsByEvent(eventId);
  },

  createGuest: async (
    guestData: Omit<Guest, "id" | "created_at">,
  ): Promise<Guest> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot create guests in static mode");
    }

    return guestsApi.createGuest(guestData);
  },

  updateGuest: async (
    id: string,
    guestData: Partial<Guest>,
  ): Promise<Guest> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot update guests in static mode");
    }

    return guestsApi.updateGuest(id, guestData);
  },

  deleteGuest: async (id: string): Promise<void> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot delete guests in static mode");
    }

    return guestsApi.deleteGuest(id);
  },

  updateGuestStatus: async (
    id: string,
    status: Guest["status"],
  ): Promise<Guest> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot update guest status in static mode");
    }

    return guestsApi.updateGuestStatus(id, status);
  },

  assignTable: async (id: string, tableNumber: number): Promise<Guest> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot assign tables in static mode");
    }

    return guestsApi.assignTable(id, tableNumber);
  },

  removeTableAssignment: async (id: string): Promise<Guest> => {
    if (shouldUseStaticData()) {
      throw new Error("Cannot remove table assignments in static mode");
    }

    return guestsApi.removeTableAssignment(id);
  },
};
