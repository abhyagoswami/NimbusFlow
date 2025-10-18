import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Mail } from "lucide-react";
import type { Guest } from "@/types/Guest";
import { cn } from "@/lib/utils";
import Typography from "@/components/ui/typography";

interface GuestInfoModalProps {
  guest: Guest;
  isOpen: boolean;
  onClose: () => void;
  position: { x: number; y: number };
  className?: string;
}

export const GuestInfoModal: React.FC<GuestInfoModalProps> = ({
  guest,
  isOpen,
  onClose,
  position,
  className,
}) => {
  if (!isOpen) return null;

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

  // Smart positioning: detect if modal would go off-screen
  const modalHeight = 250; // Approximate modal height (reduced)
  const isUpperHalf = position.y < window.innerHeight / 2;
  const firstModalWidth = 300; // Approximate width of AssignedGuestsPopup
  const offsetGap = 25;
  const modalLeft = Math.max(
    10,
    Math.min(position.x + firstModalWidth - offsetGap, window.innerWidth - 270),
  );

  let modalTop;
  let transform;

  if (isUpperHalf) {
    // Table is in upper half - position modal starting at halfway point of first modal
    // First modal is at position.y - 10 with translateY(-100%), so its center is roughly at position.y - 60
    modalTop = Math.min(position.y - 60, window.innerHeight - modalHeight - 10);
    transform = "translateY(-50%)";
  } else {
    // Table is in lower half - position modal above the table popup but closer
    modalTop = Math.max(10, position.y - 10);
    transform = "translateY(-100%)";
  }

  return (
    <div
      className={cn("fixed z-[10000] pointer-events-auto", className)}
      style={{
        left: modalLeft,
        top: modalTop,
        transform,
      }}
    >
      <Card className="w-[270px] shadow-xl border-2 bg-background/95 backdrop-blur-sm gap-1 text-start">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold truncate pr-2">
              {guest.name}
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 flex-shrink-0"
              onClick={onClose}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-2 pt-0 pb-3">
          {/* Email */}
          {guest.email && (
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3 text-muted-foreground" />
              <Typography.Small className="text-xs sm:text-sm truncate">
                {guest.email}
              </Typography.Small>
            </div>
          )}

          {/* Two-column layout for key info */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <Typography.Small className="text-muted-foreground text-[10px]">
                Party
              </Typography.Small>
              <Typography.Small className="text-xs font-medium">
                {guest.guest_count}{" "}
                {guest.guest_count === 1 ? "person" : "people"}
              </Typography.Small>
            </div>
            <div>
              <Typography.Small className="text-muted-foreground text-[10px]">
                Code
              </Typography.Small>
              <Typography.Small className="text-xs font-mono font-medium">
                {guest.claim_code}
              </Typography.Small>
            </div>
          </div>

          {/* Status and Role */}
          <div className="flex gap-1.5">
            <Badge
              className={cn(
                "text-[10px] py-0.5 px-1.5 capitalize",
                getStatusColor(guest.status),
              )}
            >
              {guest.status}
            </Badge>
            <Badge
              className={cn(
                "text-[10px] py-0.5 px-1.5 capitalize",
                getRoleColor(guest.role),
              )}
            >
              {guest.role}
            </Badge>
          </div>

          {(guest.tags.length > 0 ||
            (guest.dietary && guest.dietary.length > 0) ||
            (guest.disability && guest.disability.length > 0)) && (
            <div className="space-y-1.5">
              {/* Tags */}
              {guest.tags.length > 0 && (
                <div>
                  <Typography.Small className="text-muted-foreground text-[10px] mb-1 block">
                    Tags
                  </Typography.Small>
                  <div className="flex flex-wrap gap-1">
                    {guest.tags.slice(0, 3).map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-[10px] py-0.5 px-1.5"
                      >
                        {tag}
                      </Badge>
                    ))}
                    {guest.tags.length > 3 && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] py-0.5 px-1.5"
                      >
                        +{guest.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Dietary Requirements */}
              {guest.dietary && guest.dietary.length > 0 && (
                <div>
                  <Typography.Small className="text-muted-foreground text-[10px] mb-1 block">
                    Dietary
                  </Typography.Small>
                  <div className="flex flex-wrap gap-1">
                    {guest.dietary.slice(0, 2).map((dietary, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-[10px] py-0.5 px-1.5 border-green-200 text-green-700 dark:border-green-800 dark:text-green-400"
                      >
                        {dietary}
                      </Badge>
                    ))}
                    {guest.dietary.length > 2 && (
                      <Badge
                        variant="outline"
                        className="text-[10px] py-0.5 px-1.5 border-green-200 text-green-700 dark:border-green-800 dark:text-green-400"
                      >
                        +{guest.dietary.length - 2}
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Disability Requirements */}
              {guest.disability && guest.disability.length > 0 && (
                <div>
                  <Typography.Small className="text-muted-foreground text-[10px] mb-1 block">
                    Disability
                  </Typography.Small>
                  <div className="flex flex-wrap gap-1">
                    {guest.disability.slice(0, 2).map((disability, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-[10px] py-0.5 px-1.5 border-blue-200 text-blue-700 dark:border-blue-800 dark:text-blue-400"
                      >
                        {disability}
                      </Badge>
                    ))}
                    {guest.disability.length > 2 && (
                      <Badge
                        variant="outline"
                        className="text-[10px] py-0.5 px-1.5 border-blue-200 text-blue-700 dark:border-blue-800 dark:text-blue-400"
                      >
                        +{guest.disability.length - 2}
                      </Badge>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Notes (single line) */}
          {guest.notes && (
            <div>
              <Typography.Small className="text-muted-foreground text-[10px] mb-1 block">
                Notes
              </Typography.Small>
              <Typography.P className="text-xs sm:text-xs [&:not(:first-child)]:mt-0">
                {guest.notes}
              </Typography.P>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
