import { Sidebar } from "@/components/ui/sidebar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useGuestsByEvent } from "@/hooks/useGuests";
import {
  EventManagerSidebar,
  GridCanvas,
} from "@/pages/SandboxPage/components";
import { SeatingProvider } from "@/pages/SandboxPage/contexts";
import { TableProvider } from "@/pages/SandboxPage/context/TableContext";
import { type Mode } from "@/pages/SandboxPage/types/Mode";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import type { Project } from "@/types/Project";
import React from "react";

type SandboxPlaygroundProps = {
  project: Project;
};

export const SandboxPlayground = ({ project }: SandboxPlaygroundProps) => {
  const [tool, setTool] = React.useState<Tool>("select");
  const [mode, setMode] = React.useState<Mode>("design");
  const [activeTableId, setActiveTableId] = React.useState<string | null>(null);
  const { data: guests } = useGuestsByEvent(project.id);

  const handleToolChange = (selectedTool: Tool) => {
    setTool(selectedTool);
    // Clear active table when switching to basic tools or in assign mode
    if (selectedTool !== "table" || mode === "assign") {
      setActiveTableId(null);
    }
  };

  const handleTableSelect = (tableId: string) => {
    setTool("table");
    setActiveTableId(tableId);
  };

  const handleSaveProject = async (updates: {
    title: string;
    description: string;
    status: "planning" | "active" | "completed" | "archived";
    starts_at: string;
    ends_at: string;
    timezone: string;
    venue_name: string;
    venue_address: string;
    venue_info: string;
  }) => {
    console.log("Saving project updates:", updates);
    // TODO: Implement actual project update API call
  };

  return (
    <TableProvider initialTableTypes={project.floorplandata.customTables}>
      <SeatingProvider eventId={project.id} guests={guests ?? []}>
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel defaultSize={25} minSize={10} maxSize={40}>
            <Sidebar
              className="h-full border-r-0 w-full"
              side="left"
              variant="sidebar"
              collapsible="none"
              style={{ "--sidebar-width": "100%" } as React.CSSProperties}
            >
              <EventManagerSidebar
                activeTableId={activeTableId}
                onTableSelect={handleTableSelect}
                mode={mode}
                onModeChange={setMode}
              />
            </Sidebar>
          </ResizablePanel>

          {/* Resize Handle */}
          <ResizableHandle withHandle />

          {/* Main Canvas Panel */}
          <ResizablePanel defaultSize={75} minSize={50}>
            <div className="relative h-full">
              <GridCanvas
                className="absolute inset-0 w-full h-full"
                tool={tool}
                onToolChange={handleToolChange}
                activeTableId={activeTableId}
                mode={mode}
                project={project}
                onSaveProject={handleSaveProject}
              />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </SeatingProvider>
    </TableProvider>
  );
};
