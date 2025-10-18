import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "sonner";

export const AuthEventHandler = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const handleUnauthorized = () => {
      queryClient.clear();

      toast.error("Your session has expired. Please log in again.");

      if (typeof window !== "undefined") {
        // failsafe if we encounter an unauthorized event
        window.location.href = "/signin";
      }
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, [queryClient]);

  return null; // This component doesn't render anything
};
