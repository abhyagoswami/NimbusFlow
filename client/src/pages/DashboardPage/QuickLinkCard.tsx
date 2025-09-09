import { Card } from "@/components/ui/card";
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Typography from "@/components/ui/typography";

type QuickLinkCardProps = {
  icon: LucideIcon;
  title: string;
  to: string;
  description?: string;
};

export const QuickLinkCard = ({
  icon: Icon,
  title,
  to,
  description,
}: QuickLinkCardProps) => {
  return (
    <Link to={to} className="block w-full">
      <Card className="p-4 w-full transition-all duration-200 hover:shadow-md hover:scale-[1.02] cursor-pointer">
        <div className="flex items-center gap-3 w-full">
          {/* First column: Icon */}
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
          </div>

          {/* Second column: Content */}
          <div className="flex-1 min-w-0 pr-2 text-start">
            <Typography.H3 className="text-md font-medium text-foreground line-clamp-2">
              {title}
            </Typography.H3>
            {description && (
              <Typography.Muted className="sm:text-xs text-muted-foreground mt-1 line-clamp-1">
                {description}
              </Typography.Muted>
            )}
          </div>

          {/* Third column: Arrow indicator */}
          <div className="flex-shrink-0">
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </Card>
    </Link>
  );
};
