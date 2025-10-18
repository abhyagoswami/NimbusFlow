import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/Project";
import type { Guest } from "@/types/Guest";

type FloorplanScreenProps = {
  project: Project | null;
  currentGuest: Guest | null;
  onDone: () => void;
};

export const FloorplanScreen: React.FC<FloorplanScreenProps> = ({
  project,
  currentGuest,
  onDone,
}) => {
  if (!project) return null;
  return (
    <main className="relative z-20 w-full p-6">
      <header className="text-start mb-6">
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
      </header>

      <section className="w-full">
        <header className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-semibold text-foreground">
            Event & Guest Details
          </h3>
          <Button size="sm" variant="secondary" onClick={onDone}>
            Done
          </Button>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className={cn("bg-card/80 backdrop-blur-sm border-border/50")}>
            <CardHeader>
              <CardTitle className={cn("text-left text-xl text-foreground")}>
                Event Details
              </CardTitle>
            </CardHeader>
            <CardContent className="text-start">
              <dl className="space-y-2">
                <div>
                  <dt className="font-semibold inline">Venue:</dt>{" "}
                  <dd className="inline">{project.venue_name || "N/A"}</dd>
                </div>
                <div>
                  <dt className="font-semibold inline">Address:</dt>{" "}
                  <dd className="inline">{project.venue_address || "N/A"}</dd>
                </div>
                <div>
                  <dt className="font-semibold inline">Start:</dt>{" "}
                  <dd className="inline">
                    {project.starts_at
                      ? new Date(project.starts_at).toLocaleString()
                      : "TBD"}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold inline">End:</dt>{" "}
                  <dd className="inline">
                    {project.ends_at
                      ? new Date(project.ends_at).toLocaleString()
                      : "TBD"}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold inline">Additional Info:</dt>{" "}
                  <dd className="inline">{project.venue_info || "N/A"}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          {/* Guest Details - Right Column */}
          <Card className={cn("bg-card/80 backdrop-blur-sm border-border/50")}>
            <CardHeader>
              <CardTitle className={cn("text-left text-xl text-foreground")}>
                Your Details
              </CardTitle>
            </CardHeader>
            <CardContent className="text-start">
              {currentGuest ? (
                <dl className="space-y-2">
                  <div>
                    <dt className="font-semibold inline">Name:</dt>{" "}
                    <dd className="inline">{currentGuest.name}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold inline">Email:</dt>{" "}
                    <dd className="inline">{currentGuest.email}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold inline">Status:</dt>{" "}
                    <dd className="inline capitalize">{currentGuest.status}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold inline">Guest Count:</dt>{" "}
                    <dd className="inline">{currentGuest.guest_count}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold inline">Table Number:</dt>{" "}
                    <dd className="inline">
                      {currentGuest.table_number || "Not assigned"}
                    </dd>
                  </div>
                  {currentGuest.notes && (
                    <div>
                      <dt className="font-semibold inline">Notes:</dt>{" "}
                      <dd className="inline">{currentGuest.notes}</dd>
                    </div>
                  )}
                </dl>
              ) : (
                <p className="text-muted-foreground">
                  Guest information not available
                </p>
              )}
            </CardContent>
          </Card>
        </section>
      </section>
    </main>
  );
};
