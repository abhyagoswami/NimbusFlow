import * as React from "react";
import { SidebarHeader, SidebarContent } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ModeTab } from "@/pages/SandboxPage/components/Sidebar/ModeTab";
import type { Mode } from "@/pages/SandboxPage/types/Mode";
import { DesignSidebar } from "@/pages/SandboxPage/components/Sidebar/DesignSidebar";
import { AssignSidebar } from "@/pages/SandboxPage/components/Sidebar/AssignSidebar";

interface EventManagerSidebarProps {
  activeTableId: string | null;
  onTableSelect: (tableId: string) => void;
  mode: Mode;
  onModeChange: (m: Mode) => void;
}

export const EventManagerSidebar: React.FC<EventManagerSidebarProps> = ({
  activeTableId,
  onTableSelect,
  mode,
  onModeChange,
}) => {
  return (
    <>
      <SidebarHeader className="px-3 pt-3 shrink-0">
        <h2 className="text-3xl font-bold text-left text-accent-foreground">
          Event Planner
        </h2>
        <Separator className="mt-3" />
      </SidebarHeader>

      <SidebarContent className="px-3 py-3 overflow-hidden flex flex-col">
        {/* Mode tabs controller */}
        <div className="mb-4 flex-shrink-0">
          <ModeTab mode={mode} onModeChange={onModeChange} />
        </div>

        {/* Mode-specific content */}
        <div className="flex-1 min-h-0">
          {mode === "design" ? (
            <DesignSidebar
              activeTableId={activeTableId}
              onTableSelect={onTableSelect}
            />
          ) : (
            <AssignSidebar />
          )}
        </div>
      </SidebarContent>
    </>
  );
};
