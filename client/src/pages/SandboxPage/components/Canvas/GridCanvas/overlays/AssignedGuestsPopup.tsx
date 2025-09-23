import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Users, UserMinus2, Info } from "lucide-react";
import type { Guest } from "@/types/Guest";
import { cn } from "@/lib/utils";
import Typography from "@/components/ui/typography";

interface AssignedGuestsPopupProps {
  guests: Guest[];
  tableId: string;
  position: { x: number; y: number };
  onUnassignGuest?: (guestId: string) => void;
  onViewGuestInfo?: (guest: Guest) => void;
  onClose?: () => void;
  className?: string;
}

export const AssignedGuestsPopup: React.FC<AssignedGuestsPopupProps> = ({
  guests,
  tableId,
  position,
  onUnassignGuest,
  onViewGuestInfo,
  onClose,
  className,
}) => {
  if (guests.length === 0) return null;

  // Get a short table identifier for display
  const tableDisplayId = tableId.slice(-4);

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-500/10 text-green-700 border-green-200 dark:text-green-400 dark:border-green-800";
      case "declined":
        return "bg-red-500/10 text-red-700 border-red-200 dark:text-red-400 dark:border-red-800";
      case "invited":
        return "bg-blue-500/10 text-blue-700 border-blue-200 dark:text-blue-400 dark:border-blue-800";
      case "staff":
        return "bg-purple-500/10 text-purple-700 border-purple-200 dark:text-purple-400 dark:border-purple-800";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-200 dark:text-gray-400 dark:border-gray-800";
    }
  };

  // Get role color
  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-orange-500/10 text-orange-700 border-orange-200 dark:text-orange-400 dark:border-orange-800";
      case "planner":
        return "bg-indigo-500/10 text-indigo-700 border-indigo-200 dark:text-indigo-400 dark:border-indigo-800";
      case "guest":
        return "bg-slate-500/10 text-slate-700 border-slate-200 dark:text-slate-400 dark:border-slate-800";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-200 dark:text-gray-400 dark:border-gray-800";
    }
  };

  return (
    <div
      className={cn("fixed z-[9999] pointer-events-auto", className)}
      style={{
        left: Math.max(10, position.x + 10),
        top: Math.max(10, position.y - 10),
        transform: "translateY(-100%)",
      }}
    >
      <Card className="min-w-[200px] max-w-[300px] shadow-lg border-2 gap-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm flex items-center gap-2">
              <Users className="h-4 w-4" />
              Table {tableDisplayId}
            </CardTitle>
            {onClose && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={onClose}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">
              {guests.length} guest{guests.length !== 1 ? "s" : ""} assigned
            </div>
            <div className="space-y-1">
              {guests.map((guest) => (
                <div
                  key={guest.id}
                  className="flex items-center justify-between p-2 rounded-md bg-muted/50 gap-4"
                >
                  <div className="flex flex-col">
                    <Typography.Small className="text-sm text-start">
                      {guest.name}
                    </Typography.Small>
                    <div className="flex gap-1 mt-1">
                      <Badge
                        className={cn(
                          "text-xs capitalize",
                          getStatusColor(guest.status),
                        )}
                      >
                        {guest.status}
                      </Badge>
                      {guest.role !== "guest" && (
                        <Badge
                          className={cn(
                            "text-xs capitalize",
                            getRoleColor(guest.role),
                          )}
                        >
                          {guest.role}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {onViewGuestInfo && (
                      <Button
                        variant="secondary"
                        size="icon"
                        onClick={() => onViewGuestInfo(guest)}
                        title="View guest details"
                        className="h-8 w-8"
                      >
                        <Info className="h-3 w-3" />
                      </Button>
                    )}
                    {onUnassignGuest && (
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => onUnassignGuest(guest.id)}
                        title="Unassign guest"
                        className="h-8 w-8"
                      >
                        <UserMinus2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
