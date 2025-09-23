import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type PanelProps = {
  title?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
};

export const Panel: React.FC<PanelProps> = ({
  title,
  description,
  className,
  children,
  footer,
}) => {
  return (
    <Card className={cn("h-full min-h-0 min-w-0 flex flex-col", className)}>
      {(title || description) && (
        <CardHeader className="space-y-1 items-center text-center">
          {title && <CardTitle className="text-xl">{title}</CardTitle>}
          {description && (
            <CardDescription className="break-words">
              {description}
            </CardDescription>
          )}
        </CardHeader>
      )}

      <CardContent className="flex-1 min-h-0 min-w-0 overflow-y-auto overflow-x-hidden">
        {children}
      </CardContent>

      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
};
