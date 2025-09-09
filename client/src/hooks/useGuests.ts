import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { guestsService } from "@/services/guests";
import type { Guest } from "@/types/Guest";
import { toast } from "sonner";

// Query keys for consistent cache management
export const guestsKeys = {
  all: ["guests"] as const,
  lists: () => [...guestsKeys.all, "list"] as const,
  list: (filters: string) => [...guestsKeys.lists(), { filters }] as const,
  details: () => [...guestsKeys.all, "detail"] as const,
  detail: (id: string) => [...guestsKeys.details(), id] as const,
  byEvent: (eventId: string) =>
    [...guestsKeys.all, "byEvent", eventId] as const,
};

// Custom hooks for guests
export const useGuests = () => {
  return useQuery({
    queryKey: guestsKeys.lists(),
    queryFn: guestsService.getGuests,
    retry: (failureCount, error) => {
      // Don't retry on 4xx errors (client errors)
      if (error && "status" in error && typeof error.status === "number") {
        if (error.status >= 400 && error.status < 500) {
          return false;
        }
      }
      // Retry up to 3 times for other errors
      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useGuest = (id: string) => {
  return useQuery({
    queryKey: guestsKeys.detail(id),
    queryFn: () => guestsService.getGuest(id),
    enabled: !!id, // Only run if id exists
  });
};

export const useGuestsByEvent = (eventId: string) => {
  return useQuery({
    queryKey: guestsKeys.byEvent(eventId),
    queryFn: () => guestsService.getGuestsByEvent(eventId),
    enabled: !!eventId, // Only run if eventId exists
  });
};

export const useCreateGuest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: guestsService.createGuest,
    onSuccess: (newGuest) => {
      // Invalidate and refetch guests list
      queryClient.invalidateQueries({ queryKey: guestsKeys.lists() });
      // Invalidate event-specific guests if the guest has an event_id
      if (newGuest.event_id) {
        queryClient.invalidateQueries({
          queryKey: guestsKeys.byEvent(newGuest.event_id),
        });
      }
      toast.success(`Invite sent to ${newGuest.name} at ${newGuest.email}`);
    },
    onError: (error) => {
      console.error("Error creating guest:", error);
      toast.error("Failed to send invite. Please try again.");
    },
  });
};

export const useUpdateGuest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Guest> }) =>
      guestsService.updateGuest(id, data),
    onSuccess: (updatedGuest, variables) => {
      // Invalidate both the list and the specific guest
      queryClient.invalidateQueries({ queryKey: guestsKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: guestsKeys.detail(variables.id),
      });
      // Invalidate event-specific guests if the guest has an event_id
      if (updatedGuest.event_id) {
        queryClient.invalidateQueries({
          queryKey: guestsKeys.byEvent(updatedGuest.event_id),
        });
      }
    },
  });
};

export const useDeleteGuest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: guestsService.deleteGuest,
    onSuccess: () => {
      // Invalidate guests list
      queryClient.invalidateQueries({ queryKey: guestsKeys.lists() });
      // Note: We can't invalidate event-specific queries here since we don't know the event_id
      // Consider passing the guest object or event_id if needed
    },
  });
};

export const useUpdateGuestStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Guest["status"] }) =>
      guestsService.updateGuestStatus(id, status),
    onSuccess: (updatedGuest, variables) => {
      // Invalidate both the list and the specific guest
      queryClient.invalidateQueries({ queryKey: guestsKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: guestsKeys.detail(variables.id),
      });
      // Invalidate event-specific guests
      if (updatedGuest.event_id) {
        queryClient.invalidateQueries({
          queryKey: guestsKeys.byEvent(updatedGuest.event_id),
        });
      }
    },
  });
};

export const useAssignTable = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, tableNumber }: { id: string; tableNumber: number }) =>
      guestsService.assignTable(id, tableNumber),
    onSuccess: (updatedGuest, variables) => {
      // Invalidate both the list and the specific guest
      queryClient.invalidateQueries({ queryKey: guestsKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: guestsKeys.detail(variables.id),
      });
      // Invalidate event-specific guests
      if (updatedGuest.event_id) {
        queryClient.invalidateQueries({
          queryKey: guestsKeys.byEvent(updatedGuest.event_id),
        });
      }
    },
  });
};

export const useRemoveTableAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: guestsService.removeTableAssignment,
    onSuccess: (updatedGuest, id) => {
      // Invalidate both the list and the specific guest
      queryClient.invalidateQueries({ queryKey: guestsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: guestsKeys.detail(id) });
      // Invalidate event-specific guests
      if (updatedGuest.event_id) {
        queryClient.invalidateQueries({
          queryKey: guestsKeys.byEvent(updatedGuest.event_id),
        });
      }
    },
  });
};
