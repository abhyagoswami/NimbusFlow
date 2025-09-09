import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";

export const AssignStatusBar = () => {
  const { selectedGuest } = useSeating();
  if (!selectedGuest) return null;
  return (
    <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border bg-background/80 px-3 py-1 text-sm shadow-sm">
      Assigning <span className="font-medium">{selectedGuest.name}</span> —
      click a table
    </div>
  );
};
