import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { LucideIcon } from "lucide-react";

type QuickLinkCardProps = {
  icon: LucideIcon;
  title: string;
  buttonText: string;
  onAction: () => void;
};

export const QuickLinkCard = ({
  icon: Icon,
  title,
  buttonText,
  onAction,
}: QuickLinkCardProps) => {
  return (
    <Card className="p-4 w-full">
      <div className="flex items-center gap-3 w-full">
        {/* First column: Icon */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>

        {/* Second column: Content title */}
        <div className="flex-1 min-w-0 pr-2">
          <h3 className="text-sm font-medium text-foreground line-clamp-2">
            {title}
          </h3>
        </div>

        {/* Third column: Action button */}
        <div className="flex-shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={onAction}
            className="whitespace-nowrap min-w-[80px]"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </Card>
  );
};
