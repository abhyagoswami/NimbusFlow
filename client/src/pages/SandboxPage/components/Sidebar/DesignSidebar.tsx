import * as React from "react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  TABLE_TYPES,
  ENTERTAINMENT_TYPES,
  SERVICE_TYPES,
} from "@/data/tableTypes";
import type { Tool } from "@/pages/SandboxPage/types/Tool";

interface DesignSidebarProps {
  tool: Tool;
  activeTableId: string | null;
  onToolChange: (tool: Tool) => void;
}

export const DesignSidebar: React.FC<DesignSidebarProps> = ({
  tool,
  activeTableId,
  onToolChange,
}) => {
  const tableBtnClasses = (active: boolean) =>
    active
      ? "bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent"
      : "border border-input bg-background hover:bg-accent hover:text-accent-foreground";

  const showItems = (items: typeof TABLE_TYPES) => (
    <SidebarMenu className="space-y-2">
      {items.map((tt) => {
        const active = activeTableId === tt.id;
        const Icon = tt.icon;
        return (
          <SidebarMenuItem key={tt.id}>
            <SidebarMenuButton
              size="lg"
              isActive={active}
              onClick={() => onToolChange(tt.id)}
              className={cn(
                "rounded-xl text-base px-3 transition-colors",
                tableBtnClasses(active),
              )}
            >
              {Icon && <Icon className="mr-2 h-4 w-4" />}
              <span className="font-medium">{tt.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );

  return (
    <>
      <SidebarGroup className="p-0">
        <SidebarGroupLabel className="text-xl tracking-wider px-0 text-black dark:text-white">
          Drawing Tools
        </SidebarGroupLabel>
        <SidebarGroupContent className="px-0 py-3">
          <div className="flex flex-row flex-wrap items-center gap-2">
            <Button
              variant={tool === "select" ? "default" : "outline"}
              onClick={() => onToolChange("select")}
            >
              Select
            </Button>
            <Button
              variant={tool === "wall" ? "default" : "outline"}
              onClick={() => onToolChange("wall")}
            >
              Wall
            </Button>
            <Button
              variant={tool === "erase" ? "default" : "outline"}
              onClick={() => onToolChange("erase")}
            >
              Erase
            </Button>
          </div>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup className="p-0">
        <SidebarGroupLabel className="text-xl tracking-wider px-0 text-black dark:text-white">
          Tables
        </SidebarGroupLabel>
        <SidebarGroupContent className="px-0">
          {showItems(TABLE_TYPES)}
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup className="p-0">
        <SidebarGroupLabel className="text-xl tracking-wider px-0 text-black dark:text-white">
          Entertainment
        </SidebarGroupLabel>
        <SidebarGroupContent className="px-0">
          {showItems(ENTERTAINMENT_TYPES)}
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup className="p-0">
        <SidebarGroupLabel className="text-xl tracking-wider px-0 text-black dark:text-white">
          Services
        </SidebarGroupLabel>
        <SidebarGroupContent className="px-0">
          {showItems(SERVICE_TYPES)}
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  );
};
