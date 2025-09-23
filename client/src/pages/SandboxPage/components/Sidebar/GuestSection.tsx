import * as React from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import type { Guest } from "@/types/Guest";
import { ScrollArea } from "@/components/ui/scroll-area";

interface GuestSectionProps {
  title: string;
  guests: Guest[];
  onGuestSelect?: (guest: Guest) => void;
  renderGuestContent?: (guest: Guest) => React.ReactNode;
  renderGuestActions?: (guest: Guest) => React.ReactNode;
  placeholder?: string;
  emptyMessage?: string;
  disableClick?: boolean;
}

export const GuestSection: React.FC<GuestSectionProps> = ({
  title,
  guests,
  onGuestSelect,
  renderGuestContent,
  renderGuestActions,
  placeholder = "Search guests...",
  emptyMessage = "No guests found.",
  disableClick = false,
}) => {
  return (
    <div className="h-1/2 flex flex-col">
      <Command className="w-full h-full flex flex-col rounded-xl border bg-background text-start">
        <CommandInput placeholder={placeholder} className="shrink-0" />
        <ScrollArea className="h-[100%]">
          <CommandList className="flex-1 overflow-auto max-h-none">
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <CommandGroup heading={`${title} (${guests.length})`}>
              {guests.map((guest) => (
                <CommandItem
                  key={guest.id}
                  value={`${guest.name} ${guest.email ?? ""} ${guest.role ?? ""} ${guest.status ?? ""}`}
                  onSelect={
                    disableClick ? undefined : () => onGuestSelect?.(guest)
                  }
                  className={disableClick ? "cursor-default" : ""}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex-1">
                      {renderGuestContent ? (
                        renderGuestContent(guest)
                      ) : (
                        <span className="font-medium">{guest.name}</span>
                      )}
                    </div>
                    {renderGuestActions && (
                      <div className="flex items-center gap-1 ml-2">
                        {renderGuestActions(guest)}
                      </div>
                    )}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </ScrollArea>
      </Command>
    </div>
  );
};
