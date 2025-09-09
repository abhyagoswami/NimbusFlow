import { EventErrorFallback } from "@/components/EventErrorFallback";
import { useGuests } from "@/hooks/useGuests";
import { useProjectContext } from "@/pages/GuestsPage/context/ProjectContext";
import { columns } from "@/pages/GuestsPage/guest-table/columns";
import { GuestListTable } from "@/pages/GuestsPage/guest-table/GuestListTable";
import { GuestTableSkeleton } from "@/pages/GuestsPage/GuestTableSkeleton";

export const GuestList = () => {
  const { data: guests, isLoading, error, refetch } = useGuests();
  const { selectedProject } = useProjectContext();
  const filteredGuests = guests?.filter(
    (guest) => guest.event_id === selectedProject?.id,
  );

  if (isLoading)
    return (
      <div className="container mx-auto">
        <GuestTableSkeleton rows={10} />
      </div>
    );

  if (error)
    return (
      <div className="container mx-auto">
        <EventErrorFallback error={error.message} onRetry={refetch} />
      </div>
    );

  return (
    <div className="container mx-auto">
      <GuestListTable columns={columns} data={filteredGuests ?? []} />
    </div>
  );
};
