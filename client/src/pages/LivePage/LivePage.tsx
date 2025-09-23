import * as React from "react";
import activitiesData from "@/data/activities.json";
import { ParticlesComponent } from "@/pages/HomePage/ParticlesComponent";
import { AnimatePresence, motion } from "framer-motion";
import { CheckInScreen } from "./components/CheckInScreen";
import { FloorplanScreen } from "./components/FloorplanScreen";
import { toast } from "sonner";
import type { Project } from "@/types/Project";

export type FloorplanScreenProps = {
  project: Project | null;
  onBack: () => void;
};

export const LivePage: React.FC = () => {
  const [stage, setStage] = React.useState<"checkin" | "floorplan">("checkin");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(
    null,
  );

  const handleSubmit = React.useCallback((code: string) => {
    // Find activity with matching claim code
    const activity = activitiesData.find((a) => a.guest.claim_code === code);
    if (!activity) {
      toast.error("Invalid claim code. Please try again.");
      return;
    }
    setSelectedProject(activity.project as Project);
    setStage("floorplan");
  }, []);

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
              <FloorplanScreen
                project={selectedProject}
                onDone={() => setStage("checkin")}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
