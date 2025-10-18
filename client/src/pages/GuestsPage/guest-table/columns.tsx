import type { ColumnDef } from "@tanstack/react-table";
import {
  ArrowUpDown,
  MoreHorizontal,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import type { Guest } from "@/types/Guest";
import { Badge } from "@/components/ui/badge";
import * as Typography from "@/components/ui/typography";

export const columns: ColumnDef<Guest>[] = [
  {
    id: "select",
    size: 25,
    minSize: 25,
    maxSize: 25,
    header: ({ table }) => (
      <div className="text-center">
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-center">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "name",
    size: 150,
    header: ({ column }) => {
      const sorted = column.getIsSorted();
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="pl-0"
        >
          Name
          {sorted === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : sorted === "desc" ? (
            <ChevronDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      );
    },
    cell: ({ row }) => {
      const user = row.original;

      return <Typography.Small>{user.name}</Typography.Small>;
    },
    enableSorting: true,
    enableHiding: false,
  },
  {
    accessorKey: "status",
    size: 75,
    header: "Status",
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue || filterValue.length === 0) return true;
      return filterValue.includes(row.getValue(columnId));
    },
    cell: ({ row }) => {
      const status = row.original.status;
      const successVariants: Record<
        Guest["status"],
        | "success"
        | "default"
        | "destructive"
        | "outline"
        | "secondary"
        | "warn"
        | "info"
        | "light"
      > = {
        invited: "warn",
        accepted: "success",
        declined: "destructive",
        staff: "info",
      };

      return (
        <Badge
          variant={successVariants[status]}
          className="uppercase font-semibold"
        >
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: "role",
    size: 75,
    header: "Role",
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue || filterValue.length === 0) return true;
      return filterValue.includes(row.getValue(columnId));
    },
    cell: ({ row }) => {
      const role = row.original.role;
      const roleStyles: Record<Guest["role"], string> = {
        admin: "bg-blue-900 text-white",
        planner: "bg-blue-500 text-white",
        guest: "bg-blue-200 text-blue-900",
      };

      return (
        <Badge className={`${roleStyles[role]} uppercase font-semibold`}>
          {role}
        </Badge>
      );
    },
  },
  {
    accessorKey: "tags",
    size: 150,
    header: "Tags",
    cell: ({ row }) => {
      const tags = row.original.tags;
      return (
        <div className="flex flex-wrap gap-1">
          {tags.length > 0 ? (
            tags.map((tag) => (
              <Badge key={tag} variant="default" className="capitalize">
                {tag}
              </Badge>
            ))
          ) : (
            <Badge variant="outline">None</Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "dietary",
    size: 150,
    header: "Dietary",
    cell: ({ row }) => {
      const dietary = row.original.dietary || [];
      return (
        <div className="flex flex-wrap gap-1">
          {dietary.length > 0 ? (
            dietary.map((item, index) => (
              <Badge
                key={`${item}-${index}`}
                variant="secondary"
                className="capitalize bg-green-50 border-green-200 text-green-800"
              >
                {item}
              </Badge>
            ))
          ) : (
            <Badge variant="outline">None</Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "disability",
    size: 150,
    header: "Disability",
    cell: ({ row }) => {
      const disability = row.original.disability || [];
      return (
        <div className="flex flex-wrap gap-1">
          {disability.length > 0 ? (
            disability.map((item, index) => (
              <Badge
                key={`${item}-${index}`}
                variant="secondary"
                className="capitalize bg-blue-50 border-blue-200 text-blue-800"
              >
                {item}
              </Badge>
            ))
          ) : (
            <Badge variant="outline">None</Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "numberOfGuests",
    size: 75,
    header: ({ column }) => {
      const sorted = column.getIsSorted();
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Guests
          {sorted === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : sorted === "desc" ? (
            <ChevronDown className="ml-2 h-4 w-4" />
          ) : (
            <ArrowUpDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      );
    },
    cell: ({ row }) => {
      const numberOfGuests = row.original.guest_count;
      return <Typography.InlineCode>{numberOfGuests}</Typography.InlineCode>;
    },
  },
  {
    accessorKey: "email",
    size: 175,
    header: "Email",
  },
  {
    id: "actions",
    size: 30,
    minSize: 30,
    maxSize: 30,
    cell: ({ row }) => {
      const userDetails = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(userDetails.id)}
            >
              Copy user ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View user details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
