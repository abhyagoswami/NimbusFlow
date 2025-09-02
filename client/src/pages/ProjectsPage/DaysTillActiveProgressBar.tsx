import { Progress } from "@/components/ui/progress";
import React from "react";
import * as Typography from "@/components/ui/typography";

const MAX_DAYS = 30; // ? To be decided
export const DaysTillActiveProgressBar = ({
  activeAtDate,
}: {
  activeAtDate: string | null;
}) => {
  const [progress, setProgress] = React.useState(0);
  // Calculate progress towards a date 30 days in the future
  // i.e. if im one day away, then i'm 29/30ths of the way there
  const getDaysAwayTillActive = React.useCallback(() => {
    if (activeAtDate === null) return 0;

    const activeDate = new Date(activeAtDate || new Date());
    const currentDate = new Date();
    const diffTime = activeDate.getTime() - currentDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  }, [activeAtDate]);

  const daysAway = React.useMemo(() => {
    return getDaysAwayTillActive();
  }, [getDaysAwayTillActive]);

  const progressValue = React.useMemo(() => {
    if (activeAtDate === null) {
      return 0; // No active date, no progress
    }
    const progressPercent = ((MAX_DAYS - daysAway) / MAX_DAYS) * 100;
    return progressPercent < 0
      ? 0
      : progressPercent > 100
        ? 100
        : progressPercent;
  }, [daysAway, activeAtDate]);

  React.useEffect(() => {
    const timerId = setInterval(() => {
      setProgress(progressValue);
    }, 500); // Update every second
    return () => clearInterval(timerId);
  }, [progressValue]);
  return (
    <>
      <Progress value={progress} className="h-2.5 w-full"></Progress>
      <Typography.Muted className="text-sm text-end mt-2">
        {activeAtDate === null ? "No active date set" : `${daysAway} days away`}
      </Typography.Muted>
    </>
  );
};
