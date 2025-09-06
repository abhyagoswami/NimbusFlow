import { config } from "@/config";
import type { Guest } from "@/types/Guest";

const API_BASE_URL = config.apiBaseUrl;

// Custom error class for API errors
export class ApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    let errorData;

    try {
      errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      }
    } catch {
      // If we can't parse JSON, use the status text
    }

    throw new ApiError(errorMessage, response.status, errorData);
  }

  return response.json();
};

export const guestsApi = {
  // Get all guests
  getGuests: async (): Promise<Guest[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/guests`);
      return await handleResponse(response);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      // Network error or other fetch issues
      throw new ApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  // Get a single guest by ID
  getGuest: async (id: string): Promise<Guest> => {
    try {
      const response = await fetch(`${API_BASE_URL}/guests/${id}`);
      return await handleResponse(response);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  // Get guests by event ID
  getGuestsByEvent: async (eventId: string): Promise<Guest[]> => {
    try {
      const response = await fetch(`${API_BASE_URL}/events/${eventId}/guests`);
      return await handleResponse(response);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  // Create a new guest
  createGuest: async (
    guestData: Omit<Guest, "id" | "created_at">,
  ): Promise<Guest> => {
    try {
      const response = await fetch(`${API_BASE_URL}/guests`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(guestData),
      });
      return await handleResponse(response);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  // Update a guest
  updateGuest: async (
    id: string,
    guestData: Partial<Guest>,
  ): Promise<Guest> => {
    try {
      const response = await fetch(`${API_BASE_URL}/guests/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(guestData),
      });
      return await handleResponse(response);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  // Delete a guest
  deleteGuest: async (id: string): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/guests/${id}`, {
        method: "DELETE",
      });
      await handleResponse(response);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        "Failed to connect to server. Please check your internet connection.",
      );
    }
  },

  // Update guest status (common operation)
  updateGuestStatus: async (
    id: string,
    status: Guest["status"],
  ): Promise<Guest> => {
    return guestsApi.updateGuest(id, { status });
  },

  // Assign table to guest
  assignTable: async (id: string, tableNumber: number): Promise<Guest> => {
    return guestsApi.updateGuest(id, { table_number: tableNumber });
  },

  // Remove table assignment
  removeTableAssignment: async (id: string): Promise<Guest> => {
    return guestsApi.updateGuest(id, { table_number: null });
  },
};
