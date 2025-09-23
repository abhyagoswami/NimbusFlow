import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/Project";

type FloorplanScreenProps = {
  project: Project | null;
  onDone: () => void;
};

export const FloorplanScreen: React.FC<FloorplanScreenProps> = ({
  project,
  onDone,
}) => {
  if (!project) return null;
  return (
    <div className="relative z-20 h-full w-full p-6">
      <div className="text-center mb-6">
        <h1
          className={cn("text-4xl md:text-6xl font-bold text-foreground mb-2")}
        >
          Welcome to
        </h1>
        <h2 className={cn("text-3xl md:text-5xl font-light text-primary")}>
          {project.title}
        </h2>
        <p className={cn("mt-2 text-lg text-muted-foreground")}>
          {project.description}
        </p>
      </div>

      <div className="flex-1 w-full">
        <Card
          className={cn("h-full bg-card/80 backdrop-blur-sm border-border/50")}
        >
          <CardHeader>
            <CardTitle className={cn("text-center text-2xl text-foreground")}>
              Floorplan Preview
            </CardTitle>
            <Button
              size="sm"
              variant="secondary"
              className="absolute right-4 top-4"
              onClick={onDone}
            >
              Done
            </Button>
          </CardHeader>
          <CardContent
            className={cn(
              "flex-1 flex flex-col items-center justify-center h-full gap-4",
            )}
          >
            <div className="text-left w-full max-w-xl mx-auto space-y-2">
              <div>
                <span className="font-semibold">Venue:</span>{" "}
                {project.venue_name || "N/A"}
              </div>
              <div>
                <span className="font-semibold">Address:</span>{" "}
                {project.venue_address || "N/A"}
              </div>
              <div>
                <span className="font-semibold">Start:</span>{" "}
                {project.starts_at
                  ? new Date(project.starts_at).toLocaleString()
                  : "TBD"}
              </div>
              <div>
                <span className="font-semibold">End:</span>{" "}
                {project.ends_at
                  ? new Date(project.ends_at).toLocaleString()
                  : "TBD"}
              </div>

              <div>
                <span className="font-semibold">Additional Info:</span>{" "}
                {project.venue_info || "N/A"}
              </div>
            </div>
            <p className={cn("text-center text-muted-foreground mt-6")}>
              Interactive floorplan coming soon...
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
