import { useState } from "react";
import {
  Sidebar,
  SidebarProvider,
  SidebarWrapper,
  SidebarInset,
} from "@/components/ui/sidebar";
import { EventManagerSidebar } from "@/components/sandbox-components/EventManagerSideBar";
import GridCanvas from "@/components/sandbox-components/GridCanvas";

type Tool = "select" | "wall" | "erase" | string;

export const SandboxPage = () => {
  const [tool, setTool] = useState<Tool>("select");
  const [activeTableId, setActiveTableId] = useState<string | null>(null);

  const handleToolChange = (selectedTool: Tool) => {
    setTool(selectedTool);
    // clear table selection when user is drawing
    if (
      selectedTool === "select" ||
      selectedTool === "wall" ||
      selectedTool === "erase"
    ) {
      setActiveTableId(null);
    } else {
      // get id of the currently selected table
      setActiveTableId(selectedTool);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] -mx-4 sm:-mx-6 lg:-mx-8 -my-6 bg-background">
      <SidebarWrapper className="relative h-full min-h-auto">
        <SidebarProvider defaultOpen className="h-full min-h-0">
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
            />
          </Sidebar>
          <SidebarInset className="h-full min-h-0">
            <div className="relative h-full">
              <GridCanvas
                className="absolute inset-0 w-full h-full"
                tool={tool}
                activeTableId={activeTableId}
              />
            </div>
          </SidebarInset>
        </SidebarProvider>
      </SidebarWrapper>
    </div>
  );
};
