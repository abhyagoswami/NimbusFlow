import { Calendar } from "@/components/ui/calendar";
import { Card, CardHeader } from "@/components/ui/card";
import { DashboardHeading } from "@/pages/DashboardPage/DashboardHeading";
import { EventRangePicker } from "@/pages/DashboardPage/EventRangePicker";
import React from "react";
import type { DateRange } from "react-day-picker";

export const MainDashboardCalendar = () => {
  const [selectedRanges, setSelectedRanges] = React.useState<DateRange[]>([
    {
      from: new Date(),
      to: new Date(new Date().setDate(new Date().getDate() + 7)), // today to next week
    },
    {
      from: new Date(new Date().setDate(new Date().getDate() + 30)), // start in one month
      to: new Date(new Date().setDate(new Date().getDate() + 37)), // go for one week
    },
  ]);

  const [currentRangeIndex, setCurrentRangeIndex] = React.useState(0);

  // Get dates for non-active ranges (to show with secondary styling)
  const getSecondaryRangeDates = () => {
    const allDates: Date[] = [];
    selectedRanges.forEach((range, index) => {
      if (index !== currentRangeIndex && range.from && range.to) {
        const current = new Date(range.from);
        while (current <= range.to) {
          allDates.push(new Date(current));
          current.setDate(current.getDate() + 1);
        }
      }
    });
    return allDates;
  };

  // Get start dates for secondary ranges
  const getSecondaryRangeStarts = () => {
    const startDates: Date[] = [];
    selectedRanges.forEach((range, index) => {
      if (index !== currentRangeIndex && range.from) {
        startDates.push(new Date(range.from));
      }
    });
    return startDates;
  };

  // Get end dates for secondary ranges
  const getSecondaryRangeEnds = () => {
    const endDates: Date[] = [];
    selectedRanges.forEach((range, index) => {
      if (index !== currentRangeIndex && range.to) {
        endDates.push(new Date(range.to));
      }
    });
    return endDates;
  };

  return (
    <Card className="flex flex-col items-start">
      <div className="flex gap-2 px-4 justify-between items-center w-full flex-col md:flex-row">
        <DashboardHeading
          heading="Upcoming Events"
          subHeading="View and manage your upcoming events"
          className="text-center sm:text-center md:text-start"
        />
        {/* range selector drop down */}
        <EventRangePicker
          selectedRanges={selectedRanges}
          currentRangeIndex={currentRangeIndex}
          onRangeSelect={setCurrentRangeIndex}
        />
      </div>
      <div className="w-full space-y-4">
        <Calendar
          mode="range"
          selected={selectedRanges[currentRangeIndex]}
          onSelect={(range) => {
            if (range) {
              setSelectedRanges((prev) => {
                const newRanges = [...prev];
                newRanges[currentRangeIndex] = range;
                return newRanges;
              });
            }
          }}
          defaultMonth={selectedRanges[currentRangeIndex]?.from}
          numberOfMonths={2}
          required={true}
          className="rounded-lg border shadow-sm w-full bg-card border-none"
          modifiers={{
            // Other ranges with secondary color (non-active ranges)
            secondary: getSecondaryRangeDates(),
            secondaryStart: getSecondaryRangeStarts(),
            secondaryEnd: getSecondaryRangeEnds(),
          }}
        />
      </div>
    </Card>
  );
};
