import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { ColumnsIcon, FilterIcon, X } from "lucide-react";
import type { Table } from "@tanstack/react-table";
import React from "react";
import * as Typography from "@/components/ui/typography";
import { GuestControls } from "@/pages/GuestsPage/guest-table/GuestControls";

interface GuestTableControlsProps<TData> {
  table: Table<TData>;
}

const STATUS_OPTIONS = ["invited", "accepted", "declined", "staff"] as const;
const ROLE_OPTIONS = ["admin", "planner", "guest"] as const;

export function GuestTableControls<TData>({
  table,
}: GuestTableControlsProps<TData>) {
  const [selectedStatuses, setSelectedStatuses] = React.useState<string[]>([]);
  const [selectedRoles, setSelectedRoles] = React.useState<string[]>([]);

  // Apply filters when selections change
  React.useEffect(() => {
    if (selectedStatuses.length === 0) {
      table.getColumn("status")?.setFilterValue(undefined);
    } else {
      table.getColumn("status")?.setFilterValue(selectedStatuses);
    }
  }, [selectedStatuses, table]);

  React.useEffect(() => {
    if (selectedRoles.length === 0) {
      table.getColumn("role")?.setFilterValue(undefined);
    } else {
      table.getColumn("role")?.setFilterValue(selectedRoles);
    }
  }, [selectedRoles, table]);

  const handleStatusToggle = (status: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status],
    );
  };

  const handleRoleToggle = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role],
    );
  };

  const resetFilters = () => {
    setSelectedStatuses([]);
    setSelectedRoles([]);
    // Reset sorting state
    table.resetSorting();
  };

  // Check if there's any active sorting
  const hasSorting = table.getState().sorting.length > 0;

  return (
    <div className="flex items-center py-4 justify-between lg:flex-row flex-col">
      {/* TODO: fix responsiveness */}
      <div className="flex items-center gap-2 lg:flex-row flex-col">
        <Input
          placeholder="Search guests..."
          value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("name")?.setFilterValue(event.target.value)
          }
          className="max-w-sm min-w-xs"
        />
        {/* Column Toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              title="Toggle columns"
              size="sm"
              className="lg:w-auto w-full"
            >
              <ColumnsIcon /> Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Filter By Status */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              title="Filter by status"
              className="lg:w-auto w-full"
            >
              <FilterIcon className="h-4 w-4 mr-2" />
              Status
              {selectedStatuses.length > 0 && (
                <span className="ml-2 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
                  {selectedStatuses.length}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>
              Filter by <Typography.InlineCode>status</Typography.InlineCode>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {STATUS_OPTIONS.map((status) => (
              <DropdownMenuCheckboxItem
                key={status}
                className="capitalize"
                checked={selectedStatuses.includes(status)}
                onCheckedChange={() => handleStatusToggle(status)}
              >
                {status}
              </DropdownMenuCheckboxItem>
            ))}
            {selectedStatuses.length > 0 && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  className="text-destructive"
                  onSelect={() => setSelectedStatuses([])}
                >
                  Clear
                </DropdownMenuCheckboxItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Filter By Role */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              title="Filter by role"
              className="lg:w-auto w-full"
            >
              <FilterIcon className="h-4 w-4 mr-2" />
              Role
              {selectedRoles.length > 0 && (
                <span className="ml-2 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
                  {selectedRoles.length}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>
              Filter by <Typography.InlineCode>role</Typography.InlineCode>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {ROLE_OPTIONS.map((role) => (
              <DropdownMenuCheckboxItem
                key={role}
                className="capitalize"
                checked={selectedRoles.includes(role)}
                onCheckedChange={() => handleRoleToggle(role)}
              >
                {role}
              </DropdownMenuCheckboxItem>
            ))}
            {selectedRoles.length > 0 && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem
                  className="text-destructive"
                  onSelect={() => setSelectedRoles([])}
                >
                  Clear
                </DropdownMenuCheckboxItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Reset All Filters and Sorting */}
        {(selectedStatuses.length > 0 ||
          selectedRoles.length > 0 ||
          hasSorting) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            title="Reset all filters and sorting"
            className="text-destructive"
          >
            <X className="h-4 w-4 mr-2" />
            Reset
          </Button>
        )}

        <GuestControls />
      </div>
      <div className="flex items-center gap-2">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected
        </div>
      </div>
    </div>
  );
}
