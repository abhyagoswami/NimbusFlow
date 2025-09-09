import { Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { useGuests } from "@/hooks/useGuests";
import {
  AssignStatusBar,
  EventManagerSidebar,
  GridCanvas,
} from "@/pages/SandboxPage/components";
import { SeatingProvider } from "@/pages/SandboxPage/contexts";
import { type Mode } from "@/pages/SandboxPage/types/Mode";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { Project } from "@/types/Project";
import React from "react";

type SandboxPlaygroundProps = {
  project: Project;
};

const tools = ["select", "wall", "erase"] as const;

export const SandboxPlayground = ({ project }: SandboxPlaygroundProps) => {
  const [tool, setTool] = React.useState<Tool>("select");
  const [mode, setMode] = React.useState<Mode>("design");
  const [activeTableId, setActiveTableId] = React.useState<string | null>(null);
  const { data: guests } = useGuests();

  const handleToolChange = (selectedTool: Tool) => {
    setTool(selectedTool);
    if (tools.includes(selectedTool) || mode === "assign") {
      return setActiveTableId(null);
    }
    // TODO: this should maybe be refactored
    return setActiveTableId(selectedTool);
  };

  const handleSaveProject = async (updates: {
    title: string;
    description: string;
  }) => {
    console.log("Saving project updates:", updates);
  };

  return (
    <SeatingProvider eventId={project.id} guests={guests ?? []}>
      <Sidebar
        className="absolute h-full"
        side="left"
        variant="sidebar"
        collapsible="offcanvas"
      >
        <EventManagerSidebar
          tool={tool}
          activeTableId={activeTableId}
          onToolChange={handleToolChange}
          mode={mode}
          onModeChange={setMode}
        />
      </Sidebar>

      <SidebarInset className="h-full min-h-0">
        <div className="relative h-full">
          <GridCanvas
            className="absolute inset-0 w-full h-full"
            tool={tool}
            activeTableId={activeTableId}
            mode={mode}
            project={project}
            onSaveProject={handleSaveProject}
          />
          {mode === "assign" && <AssignStatusBar />}
        </div>
      </SidebarInset>
    </SeatingProvider>
  );
};
