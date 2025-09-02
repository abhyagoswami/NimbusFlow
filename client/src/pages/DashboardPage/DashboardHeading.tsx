import * as Typography from "@/components/ui/typography";
import { cn } from "@/lib/utils";

type DashboardHeadingProps = {
  heading: string;
  subHeading?: string;
  className?: string;
};
export const DashboardHeading = ({
  heading,
  subHeading,
  className,
}: DashboardHeadingProps) => {
  return (
    <div className={cn("sm:text-start", className)}>
      <Typography.H1 className="text-2xl lg:text-3xl">{heading}</Typography.H1>
      {subHeading && (
        <Typography.Muted className="text-xs lg:text-sm">
          {subHeading}
        </Typography.Muted>
      )}
    </div>
  );
};
