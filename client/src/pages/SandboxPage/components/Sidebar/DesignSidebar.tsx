import * as React from "react";
import { SidebarGroupLabel } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Plus, Users } from "lucide-react";
import { useTableContext } from "@/pages/SandboxPage/context/TableContext";
import { CustomTableModal } from "@/pages/SandboxPage/components/Canvas/Modal/CustomTableModal";
import type { TableType } from "@/types/tables";
import Typography from "@/components/ui/typography";
import { ScrollArea } from "@/components/ui/scroll-area";

const GRID_SIZE = 40; // 1 grid unit = 40 pixels

interface DesignSidebarProps {
  activeTableId: string | null;
  onTableSelect: (tableId: string) => void;
}

const TableCard = ({
  tableType,
  isActive,
  onSelect,
}: {
  tableType: TableType;
  isActive: boolean;
  onSelect: () => void;
}) => {
  return (
    <div
      onClick={onSelect}
      className={cn(
        "group relative cursor-pointer rounded-lg border-2 px-2 py-3 transition-all duration-200 hover:shadow-md text-start",
        isActive
          ? "border-primary bg-primary/5 shadow-sm"
          : "border-border bg-card hover:border-primary/50 hover:bg-accent/50",
      )}
    >
      <div className="flex items-center gap-2">
        <div className="flex-shrink-0 relative">
          <div className="w-16 h-12 flex items-center justify-center">
            {tableType.kind === "round" ? (
              <div
                className={cn(
                  "w-12 h-12 rounded-full border-2 transition-all duration-200 flex items-center justify-center",
                  isActive
                    ? "border-primary bg-primary/10"
                    : "border-muted-foreground/40 bg-muted/30 group-hover:border-primary/60 group-hover:bg-primary/5",
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full transition-all duration-200",
                    isActive
                      ? "bg-primary/20"
                      : "bg-muted-foreground/20 group-hover:bg-primary/15",
                  )}
                />
              </div>
            ) : (
              <div
                className={cn(
                  "w-14 h-10 rounded-md border-2 transition-all duration-200 flex items-center justify-center",
                  isActive
                    ? "border-primary bg-primary/10"
                    : "border-muted-foreground/40 bg-muted/30 group-hover:border-primary/60 group-hover:bg-primary/5",
                )}
              >
                <div
                  className={cn(
                    "w-10 h-6 rounded-sm transition-all duration-200",
                    isActive
                      ? "bg-primary/20"
                      : "bg-muted-foreground/20 group-hover:bg-primary/15",
                  )}
                />
              </div>
            )}
          </div>
        </div>

        {/* Table Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3
                className={cn(
                  "font-semibold text-sm leading-tight transition-colors line-clamp-2",
                  isActive ? "text-primary" : "text-foreground",
                )}
              >
                {tableType.name}
              </h3>
            </div>

            {/* Capacity & Dimensions */}
            <div className="flex-shrink-0 flex flex-col items-end gap-1">
              <Badge
                variant={isActive ? "default" : "secondary"}
                className={cn(
                  "text-xs px-2.5 py-1 transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground border-border group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20",
                )}
              >
                <Users className="w-3 h-3 mr-1.5" />
                {tableType.capacity}
              </Badge>
              <Badge
                variant={isActive ? "default" : "secondary"}
                className={cn(
                  "text-[10px] px-2 py-0.5 rounded transition-all duration-200 font-mono",
                  isActive
                    ? "text-secondary-foreground/80 bg-secondary/80"
                    : "text-muted-foreground/80 bg-muted/50 group-hover:text-secondary/70 group-hover:bg-secondary/5",
                )}
              >
                {Math.round((tableType.width / GRID_SIZE) * 10) / 10} ×{" "}
                {Math.round((tableType.height / GRID_SIZE) * 10) / 10}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Active Indicator */}
      {isActive && (
        <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full" />
      )}
    </div>
  );
};

const ShowItems = ({
  tableTypes,
  activeTableId,
  onTableSelect,
}: {
  tableTypes: TableType[];
  activeTableId: string | null;
  onTableSelect: (tableId: string) => void;
}) => {
  return (
    <div className="space-y-3">
      {tableTypes.map((tt) => (
        <TableCard
          key={tt.id}
          tableType={tt}
          isActive={activeTableId === tt.id}
          onSelect={() => onTableSelect(tt.id)}
        />
      ))}
    </div>
  );
};

export const DesignSidebar: React.FC<DesignSidebarProps> = ({
  activeTableId,
  onTableSelect,
}) => {
  const { tableTypes, addCustomTable } = useTableContext();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <div className="flex flex-col h-full">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 space-y-2 pb-4">
          <div className="flex items-center justify-between">
            <SidebarGroupLabel className="text-xl font-bold tracking-wide px-0 text-foreground">
              Tables
            </SidebarGroupLabel>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className={cn(
                "h-9 px-3 rounded-lg border-2 transition-all duration-200",
                "hover:border-primary hover:bg-primary/5 hover:text-primary",
                "focus:border-primary focus:bg-primary/5 focus:text-primary",
                "active:scale-95",
              )}
            >
              <Plus className="h-4 w-4 mr-2" />
              <span className="font-medium">Custom</span>
            </Button>
          </div>

          <Typography.P className="text-start text-xs sm:text-xs text-muted-foreground">
            Choose a table type to place on your canvas
          </Typography.P>
        </div>

        {/* TABLES - Scrollable */}
        <div className="flex-1 min-h-0">
          <ScrollArea className="h-full">
            <ShowItems
              tableTypes={tableTypes ?? []}
              activeTableId={activeTableId}
              onTableSelect={onTableSelect}
            />
          </ScrollArea>
        </div>
      </div>

      <CustomTableModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={addCustomTable}
      />
    </>
  );
};
