import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Calendar, RefreshCw, Home } from "lucide-react";
import { Link } from "react-router";

type EventErrorFallbackProps = {
  error: string;
  onRetry?: () => void;
  showHomeButton?: boolean;
  title?: string;
};

export const EventErrorFallback = ({
  error,
  onRetry,
  showHomeButton = true,
  title = "Oops! Event Planning Hit a Snag",
}: EventErrorFallbackProps) => {
  return (
    <div className="flex items-center justify-center min-h-[400px] p-4">
      <Card className="max-w-md w-full p-8 text-center space-y-6">
        {/* Animated Error Icon */}
        <div className="relative mx-auto w-24 h-24">
          <div className="absolute inset-0 bg-destructive/10 rounded-full animate-ping" />
          <div className="relative bg-destructive/20 rounded-full p-6 flex items-center justify-center">
            <AlertTriangle className="w-12 h-12 text-destructive animate-bounce" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          <p className="text-sm text-muted-foreground">
            Don't worry, even the best events have unexpected moments!
          </p>
        </div>

        {/* Error Message */}
        <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0" />
            <div className="text-left">
              <p className="text-sm font-medium text-destructive mb-1">
                Error Details:
              </p>
              <p className="text-sm text-destructive/80 break-words">{error}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {onRetry && (
            <Button
              onClick={onRetry}
              className="flex-1 gap-2"
              variant="default"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </Button>
          )}

          {showHomeButton && (
            <Button
              asChild
              variant={onRetry ? "outline" : "default"}
              className="flex-1 gap-2"
            >
              <Link to="/">
                <Home className="w-4 h-4" />
                Go Home
              </Link>
            </Button>
          )}
        </div>

        {/* Encouraging Message */}
        <div className="pt-4 border-t">
          <p className="text-xs text-muted-foreground italic">
            "Every great event planner knows how to handle the unexpected. Let's
            get back to creating amazing experiences! 🎉"
          </p>
        </div>
      </Card>
    </div>
  );
};
