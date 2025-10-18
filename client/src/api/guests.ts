import { apiClient } from "@/lib/api-client";
import type { Guest } from "@/types/Guest";

export const guestsApi = {
  getGuests: async (): Promise<Guest[]> => {
    return apiClient.get<Guest[]>("/guests");
  },

  getGuest: async (id: string): Promise<Guest> => {
    return apiClient.get<Guest>(`/guest/${id}`);
  },

  getGuestsByEvent: async (eventId: string): Promise<Guest[]> => {
    const guests = await apiClient.get<Guest[]>(`/guests`);
    return guests.filter((guest) => guest.event_id === eventId);
  },

  createGuest: async (
    guestData: Omit<Guest, "id" | "created_at">,
  ): Promise<Guest> => {
    return apiClient.post<Guest>("/guest", guestData);
  },

  updateGuest: async (
    id: string,
    guestData: Partial<Guest>,
  ): Promise<Guest> => {
    return apiClient.put<Guest>(`/guest/${id}`, guestData);
  },

  deleteGuest: async (id: string): Promise<void> => {
    return apiClient.delete<void>(`/guest/${id}`);
  },

  updateGuestStatus: async (
    id: string,
    status: Guest["status"],
  ): Promise<Guest> => {
    return guestsApi.updateGuest(id, { status });
  },

  assignTable: async (id: string, tableNumber: number): Promise<Guest> => {
    return guestsApi.updateGuest(id, { table_number: tableNumber });
  },

  removeTableAssignment: async (id: string): Promise<Guest> => {
    return guestsApi.updateGuest(id, { table_number: null });
  },
};
