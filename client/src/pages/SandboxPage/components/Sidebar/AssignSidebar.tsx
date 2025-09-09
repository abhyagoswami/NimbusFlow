import * as React from "react";
import { SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useSeating } from "@/pages/SandboxPage/contexts/SeatingContext";

export const AssignSidebar: React.FC = () => {
  const { startAssign, isAssigned } = useSeating();
  const { guests } = useSeating();

  const unassigned = React.useMemo(
    () => guests.filter((g) => !isAssigned(g.id)),
    [guests, isAssigned],
  );

  return (
    <SidebarGroup className="p-0 h-full min-h-0">
      <SidebarGroupContent className="px-0 py-0 h-full min-h-0 flex">
        <Command className="w-full h-full flex flex-col rounded-xl border bg-background">
          <CommandInput placeholder="Search for a guest" className="shrink-0" />
          <CommandList className="flex-1 overflow-auto max-h-none">
            <CommandEmpty>No guests found.</CommandEmpty>

            <CommandGroup heading={`Unassigned (${unassigned.length})`}>
              {unassigned.map((g) => (
                <CommandItem
                  key={g.id}
                  value={`${g.name} ${g.email ?? ""} ${g.role ?? ""} ${g.status ?? ""}`}
                  onSelect={() => startAssign(g)}
                >
                  <span className="font-medium">{g.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};
