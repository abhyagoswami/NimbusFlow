import {
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { TABLE_TYPES } from "@/data/tableTypes";

type Tool = "select" | "wall" | "erase" | string;

interface EventManagerSidebarProps {
  tool: Tool;
  activeTableId: string | null;
  onToolChange: (tool: Tool) => void;
}

export const EventManagerSidebar = ({
  tool,
  activeTableId,
  onToolChange,
}: EventManagerSidebarProps) => {
  const handleToolSelect = (selectedTool: Tool) => {
    onToolChange(selectedTool);
  };

  return (
    <>
      <SidebarHeader className="px-3 pt-3 shrink-0">
        <h2 className="text-3xl font-bold text-left">Design Tools</h2>
        <Separator className="mt-3" />
      </SidebarHeader>

      <SidebarContent className="px-3 py-3 overflow-y-auto flex-1 min-h-0">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="text-xl tracking-wider text-muted-foreground px-0">
            Drawing Tools
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-0 py-3">
            <div className="flex gap-2">
              <Button
                variant={tool === "select" ? "default" : "outline"}
                onClick={() => handleToolSelect("select")}
              >
                Select
              </Button>
              <Button
                variant={tool === "wall" ? "default" : "outline"}
                onClick={() => handleToolSelect("wall")}
              >
                Wall
              </Button>
              <Button
                variant={tool === "erase" ? "default" : "outline"}
                onClick={() => handleToolSelect("erase")}
              >
                Erase
              </Button>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="text-xl tracking-wider text-muted-foreground px-0">
            Tables
          </SidebarGroupLabel>

          <SidebarGroupContent className="px-0">
            <SidebarMenu>
              {TABLE_TYPES.map((tt) => (
                <SidebarMenuItem key={tt.id}>
                  <SidebarMenuButton
                    size="lg"
                    className="rounded-xl border-sidebar-border bg-sidebar-accent/10 hover:bg-sidebar-accent/20 text-base px-3"
                    onClick={() => handleToolSelect(tt.id)}
                    isActive={activeTableId === tt.id}
                  >
                    <span className="font-medium">{tt.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="text-xl tracking-wider text-muted-foreground px-0">
            Entertainment
          </SidebarGroupLabel>
        </SidebarGroup>

        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="text-xl tracking-wider text-muted-foreground px-0">
            Services
          </SidebarGroupLabel>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
};
