import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown, CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";

type EventRangePickerProps = {
  selectedRanges: DateRange[];
  currentRangeIndex: number;
  onRangeSelect: (index: number) => void;
};

export const EventRangePicker = ({
  selectedRanges,
  currentRangeIndex,
  onRangeSelect,
}: EventRangePickerProps) => {
  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="min-w-[200px] justify-between">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              <span>
                Range {currentRangeIndex + 1}
                {selectedRanges[currentRangeIndex]?.from &&
                  selectedRanges[currentRangeIndex]?.to && (
                    <span className="ml-2 text-xs text-muted-foreground">
                      (
                      {selectedRanges[
                        currentRangeIndex
                      ].from!.toLocaleDateString()}{" "}
                      -{" "}
                      {selectedRanges[
                        currentRangeIndex
                      ].to!.toLocaleDateString()}
                      )
                    </span>
                  )}
              </span>
            </div>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="min-w-[250px]">
          {selectedRanges.map((range, index) => (
            <DropdownMenuItem
              key={index}
              onClick={() => onRangeSelect(index)}
              className={`cursor-pointer ${
                currentRangeIndex === index ? "bg-accent" : ""
              }`}
            >
              <div className="flex flex-col gap-1">
                <span className="font-medium">Range {index + 1}</span>
                {range.from && range.to && (
                  <span className="text-xs text-muted-foreground">
                    {range.from.toLocaleDateString()} -{" "}
                    {range.to.toLocaleDateString()}
                  </span>
                )}
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
