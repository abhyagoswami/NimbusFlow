import * as React from "react";
import { ParticlesComponent } from "@/pages/HomePage/ParticlesComponent";
import { AnimatePresence, motion } from "framer-motion";
import { CheckInScreen } from "./components/CheckInScreen";
import { FloorplanScreen } from "./components/FloorplanScreen";
import { PreviewCanvas } from "./components/PreviewCanvas";
import { TableProvider } from "@/pages/SandboxPage/context/TableContext";
import { SeatingProvider } from "@/pages/SandboxPage/contexts";
import { toast } from "sonner";
import type { Project } from "@/types/Project";
import type { Guest } from "@/types/Guest";
import { useProjects } from "@/hooks/useProjects";
import { useGuests } from "@/hooks/useGuests";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
import Typography from "@/components/ui/typography";

export type FloorplanScreenProps = {
  project: Project | null;
  currentGuest: Guest | null;
  onBack: () => void;
};

export const LivePage: React.FC = () => {
  const [stage, setStage] = React.useState<"checkin" | "floorplan">("checkin");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(
    null,
  );
  const [currentGuest, setCurrentGuest] = React.useState<Guest | null>(null);
  const { data: projects } = useProjects();
  const { data: guests } = useGuests();

  const projectGuests = React.useMemo(() => {
    if (!selectedProject || !guests) return [];
    return guests.filter((guest) => guest.event_id === selectedProject.id);
  }, [selectedProject, guests]);

  const initialAssignments = React.useMemo(() => {
    const assignments: Record<string, { guestId: string; tableId: string }> =
      {};

    if (selectedProject?.floorplandata?.tables) {
      selectedProject.floorplandata.tables.forEach((table) => {
        if (table.assignedGuests) {
          table.assignedGuests.forEach((guestId) => {
            assignments[guestId] = {
              guestId,
              tableId: table.id,
            };
          });
        }
      });
    }

    return assignments;
  }, [selectedProject?.floorplandata?.tables]);

  const isGuestAssigned = React.useMemo(() => {
    if (!currentGuest || !selectedProject) return false;

    // Check if guest is assigned to any table in the floorplan
    return (
      selectedProject.floorplandata?.tables?.some((table) =>
        table.assignedGuests?.includes(currentGuest.id),
      ) || false
    );
  }, [currentGuest, selectedProject]);

  const handleSubmit = React.useCallback(
    (code: string) => {
      const guest = guests?.find((a) => a.claim_code === code);
      if (!guest) {
        toast.error("Invalid claim code. Please try again.");
        return;
      }
      const project = projects?.find((p) => p.id === guest.event_id);
      if (!project) {
        toast.error("Project not found. Please try again.");
        return;
      }
      setSelectedProject(project);
      setCurrentGuest(guest);
      setStage("floorplan");
    },
    [guests, projects],
  );

  const urlToShare = window.location.href;

  return (
    <>
      <div className="relative z-10">
        <ParticlesComponent />
      </div>
      <div className="relative z-20">
        <AnimatePresence mode="wait">
          {stage === "checkin" ? (
            <motion.div
              key="checkin"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <CheckInScreen onSubmit={handleSubmit} urlToShare={urlToShare} />
            </motion.div>
          ) : (
            <motion.div
              key="floorplan"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex flex-col h-full">
                <FloorplanScreen
                  project={selectedProject}
                  currentGuest={currentGuest}
                  onDone={() => setStage("checkin")}
                />
                {selectedProject && (
                  <div className="flex-1 p-6 pt-0">
                    <div className="mb-4">
                      <Typography.H2 className="text-start">
                        Event Venue Layout
                      </Typography.H2>
                      <Typography.Muted className="text-start">
                        Find your seat highlighted in green. Pan around to
                        explore.
                      </Typography.Muted>
                    </div>
                    {!isGuestAssigned && (
                      <Alert variant="destructive" className="text-start">
                        <AlertCircleIcon />
                        <AlertTitle>
                          You haven't been assigned to a table yet.
                        </AlertTitle>
                        <AlertDescription>
                          Please confer with the event organisers for details.
                        </AlertDescription>
                      </Alert>
                    )}
                    <TableProvider
                      initialTableTypes={
                        selectedProject.floorplandata?.customTables || []
                      }
                    >
                      <SeatingProvider
                        eventId={selectedProject.id}
                        guests={projectGuests}
                        initialAssignments={initialAssignments}
                      >
                        <PreviewCanvas
                          project={selectedProject}
                          className="h-full min-h-[600px] mt-4"
                          currentGuest={currentGuest}
                        />
                      </SeatingProvider>
                    </TableProvider>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
