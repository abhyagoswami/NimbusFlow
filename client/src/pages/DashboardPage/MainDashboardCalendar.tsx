import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { DashboardHeading } from "@/pages/DashboardPage/DashboardHeading";
import { EventRangePicker } from "@/pages/DashboardPage/EventRangePicker";
import React from "react";

export const MainDashboardCalendar = () => {
  const [selectedDates, setSelectedDates] = React.useState<Date[]>([
    new Date(), // today
    new Date(new Date().setDate(new Date().getDate() + 7)), // next week
    new Date(new Date().setDate(new Date().getDate() + 14)), // two weeks from now
    new Date(new Date().setMonth(new Date().getMonth() + 1)), // one month from now
  ]);

  const [currentDateIndex, setCurrentDateIndex] = React.useState(0);

  // Get other selected dates (non-active dates to show with secondary styling)
  const getSecondaryDates = () => {
    return selectedDates.filter((_, index) => index !== currentDateIndex);
  };

  // Handle clicking on secondary dates to switch to that event
  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;

    // Check if the clicked date matches any of our event dates
    const eventIndex = selectedDates.findIndex(
      (eventDate) => eventDate.toDateString() === date.toDateString(),
    );

    if (eventIndex !== -1) {
      // If it's an existing event date, switch to that event
      setCurrentDateIndex(eventIndex);
    } else if (eventIndex === currentDateIndex) {
      // If it's the current event date, do nothing (already selected)
      return;
    } else {
      // If it's a new date, update the current event's date
      setSelectedDates((prev) => {
        const newDates = [...prev];
        newDates[currentDateIndex] = date;
        return newDates;
      });
    }
  };

  return (
    <Card className="flex flex-col items-start">
      <div className="flex gap-2 px-4 justify-between items-center w-full flex-col md:flex-row">
        <DashboardHeading
          heading="Upcoming Events"
          subHeading="View and manage your upcoming events"
          className="text-center sm:text-center md:text-start"
        />
        {/* date selector dropdown */}
        <EventRangePicker
          selectedDates={selectedDates}
          currentDateIndex={currentDateIndex}
          onDateSelect={setCurrentDateIndex}
        />
      </div>
      <div className="w-full space-y-4">
        <Calendar
          mode="single"
          selected={selectedDates[currentDateIndex]}
          onSelect={handleDateSelect}
          defaultMonth={selectedDates[currentDateIndex]}
          numberOfMonths={2}
          className="rounded-lg border shadow-sm w-full bg-card border-none"
          modifiers={{
            // Other selected dates with secondary color (non-active dates)
            secondary: getSecondaryDates(),
          }}
        />
      </div>
    </Card>
  );
};
