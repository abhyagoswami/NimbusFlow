import * as React from "react";
import { SidebarHeader, SidebarContent } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ModeTab } from "@/pages/SandboxPage/components/Sidebar/ModeTab";
import type { Mode } from "@/pages/SandboxPage/types/Mode";
import { DesignSidebar } from "@/pages/SandboxPage/components/Sidebar/DesignSidebar";
import type { Tool } from "@/pages/SandboxPage/types/Tool";
import { AssignSidebar } from "@/pages/SandboxPage/components/Sidebar/AssignSidebar";

interface EventManagerSidebarProps {
  tool: Tool;
  activeTableId: string | null;
  onToolChange: (tool: Tool) => void;
  mode: Mode;
  onModeChange: (m: Mode) => void;
}

export const EventManagerSidebar: React.FC<EventManagerSidebarProps> = ({
  tool,
  activeTableId,
  onToolChange,
  mode,
  onModeChange,
}) => {
  return (
    <>
      <SidebarHeader className="px-3 pt-3 shrink-0">
        <h2 className="text-3xl font-bold text-left">Design Tools</h2>
        <Separator className="mt-3" />
      </SidebarHeader>

      <SidebarContent className="px-3 py-3 overflow-y-auto flex-1 min-h-0">
        {/* Mode tabs controller */}
        <div className="mb-4">
          <ModeTab mode={mode} onModeChange={onModeChange} />
        </div>

        {/* Mode-specific content */}
        {mode === "design" ? (
          <DesignSidebar
            tool={tool}
            activeTableId={activeTableId}
            onToolChange={onToolChange}
          />
        ) : (
          <AssignSidebar />
        )}
      </SidebarContent>
    </>
  );
};
