import * as React from "react";
import { SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar";
import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";
import { GuestSection } from "./GuestSection";
import type { Guest } from "@/types/Guest";
import { Button } from "@/components/ui/button";
import { MapPin, UserMinus2 } from "lucide-react";
import Typography from "@/components/ui/typography";

export const AssignSidebar: React.FC = () => {
  const {
    startAssign,
    getUnassignedGuests,
    getAssignedGuests,
    unassign,
    assignments,
    highlightTable,
  } = useSeating();

  const unassigned = getUnassignedGuests();
  const assigned = getAssignedGuests();

  const handleLocateGuest = (guest: Guest) => {
    const assignment = assignments[guest.id];
    if (assignment?.tableId && highlightTable) {
      highlightTable(assignment.tableId);
    }
  };

  const handleUnassignGuest = (guest: Guest) => {
    unassign(guest.id);
  };

  const renderAssignedGuestContent = (guest: Guest) => {
    const assignment = assignments[guest.id];
    const tableNumber = assignment?.tableId
      ? assignment.tableId.slice(-4)
      : "N/A";

    return (
      <div className="flex flex-col">
        <span className="font-medium">{guest.name}</span>
        <Typography.Muted className="text-xs sm:text-xs">
          Table: {tableNumber}
        </Typography.Muted>
      </div>
    );
  };

  const renderAssignedGuestActions = (guest: Guest) => {
    return (
      <>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 p-0"
          onClick={(e) => {
            e.stopPropagation();
            handleLocateGuest(guest);
          }}
          title="Locate table on grid"
        >
          <MapPin className="h-3 w-3" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 p-0 text-destructive hover:text-destructive"
          onClick={(e) => {
            e.stopPropagation();
            handleUnassignGuest(guest);
          }}
          title="Unassign guest"
        >
          <UserMinus2 className="h-3 w-3" />
        </Button>
      </>
    );
  };

  return (
    <SidebarGroup className="p-0 h-full min-h-0">
      <SidebarGroupContent className="px-0 py-0 h-full min-h-0 flex flex-col gap-2">
        <GuestSection
          title="Unassigned"
          guests={unassigned}
          onGuestSelect={startAssign}
          placeholder="Search unassigned guests..."
          emptyMessage="No unassigned guests found."
        />

        <GuestSection
          title="Assigned"
          guests={assigned}
          renderGuestContent={renderAssignedGuestContent}
          renderGuestActions={renderAssignedGuestActions}
          placeholder="Search assigned guests..."
          emptyMessage="No assigned guests found."
          disableClick={true}
        />
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
