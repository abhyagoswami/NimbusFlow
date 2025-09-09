import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, CalendarIcon } from "lucide-react";

type EventRangePickerProps = {
  selectedDates: Date[];
  currentDateIndex: number;
  onDateSelect: (index: number) => void;
};

export const EventRangePicker = ({
  selectedDates,
  currentDateIndex,
  onDateSelect,
}: EventRangePickerProps) => {
  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="min-w-[200px] justify-between">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              <span>
                Event {currentDateIndex + 1}
                {selectedDates[currentDateIndex] && (
                  <span className="ml-2 text-xs text-muted-foreground">
                    ({selectedDates[currentDateIndex].toLocaleDateString()})
                  </span>
                )}
              </span>
            </div>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="min-w-[250px]">
          {selectedDates.map((date, index) => (
            <DropdownMenuItem
              key={index}
              onClick={() => onDateSelect(index)}
              className={`cursor-pointer ${
                currentDateIndex === index ? "bg-accent" : ""
              }`}
            >
              <div className="flex flex-col gap-1">
                <span className="font-medium">Event {index + 1}</span>
                <span className="text-xs text-muted-foreground">
                  {date.toLocaleDateString("en-US", {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
