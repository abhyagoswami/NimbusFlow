import * as Typography from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import React from "react";
import type { Project } from "@/types/Project";
import { useNavigate } from "react-router";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateProject } from "@/hooks/useProjects";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import type { TableType } from "@/types/tables";

const CUSTOM_TABLE_PRESETS = [
  {
    id: "custom-2-seat-round",
    name: "2-Seat Round Table",
    kind: "round",
    capacity: 2,
    width: 80,
    height: 80,
    fill: "#f8fafc",
    stroke: "#3b82f6",
  },
  {
    id: "custom-4-seat-round",
    name: "4-Seat Round Table",
    kind: "round",
    capacity: 4,
    width: 110,
    height: 110,
    fill: "#f8fafc",
    stroke: "#3b82f6",
  },
  {
    id: "custom-6-seat-round",
    name: "6-Seat Round Table",
    kind: "round",
    capacity: 6,
    width: 140,
    height: 140,
    fill: "#f8fafc",
    stroke: "#3b82f6",
  },
  {
    id: "custom-2-seat-booth",
    name: "2-Seat Booth",
    kind: "rect",
    capacity: 2,
    width: 85,
    height: 85,
    fill: "skyblue",
    stroke: "red",
  },
  {
    id: "0-seat-demo-zone",
    name: "0-Seat Demo Zone",
    kind: "rect",
    capacity: 0,
    width: 140,
    height: 85,
    fill: "grey",
    stroke: "pink",
  },
];

export type ProjectHeaderProps = {
  projects: Project[];
  setFilterValue: (searchValue: string) => void;
  onCreateProject: () => void;
};

const STATUSES = ["planning", "active", "completed", "archived"] as const;
const DEFAULT_TIMEZONE =
  typeof Intl !== "undefined"
    ? (Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC")
    : "UTC";

type CreateProjectFormState = {
  title: string;
  description: string;
  status: (typeof STATUSES)[number];
  starts_at: string;
  ends_at: string;
  timezone: string;
  venue_name: string;
  venue_address: string;
  venue_info: string;
};

const createEmptyFloorplan = (): Project["floorplandata"] => ({
  walls: [],
  tables: [],
  customTables: CUSTOM_TABLE_PRESETS as TableType[],
  images: [],
  texts: [],
});

const createDefaultFormState = (): CreateProjectFormState => ({
  title: "",
  description: "",
  status: "planning",
  starts_at: "",
  ends_at: "",
  timezone: DEFAULT_TIMEZONE,
  venue_name: "",
  venue_address: "",
  venue_info: "",
});

const formatStatus = (status: (typeof STATUSES)[number]) =>
  status.charAt(0).toUpperCase() + status.slice(1);

const CreateProjectDialog = () => {
  const navigate = useNavigate();
  const createProject = useCreateProject();
  const [isOpen, setIsOpen] = React.useState(false);
  const [formState, setFormState] = React.useState<CreateProjectFormState>(() =>
    createDefaultFormState(),
  );

  const isSubmitting = createProject.isPending;

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSubmitting) return;
    setIsOpen(nextOpen);
    if (!nextOpen) {
      setFormState(createDefaultFormState());
    }
  };

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleStatusChange = (value: (typeof STATUSES)[number]) => {
    setFormState((prev) => ({ ...prev, status: value }));
  };

  const toIsoOrNull = (value: string) =>
    value ? new Date(value).toISOString() : null;

  const toNullable = (value: string) => {
    const trimmed = value.trim();
    return trimmed === "" ? null : trimmed;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedTitle = formState.title.trim();
    if (!trimmedTitle) {
      toast.error("Project name is required.");
      return;
    }

    const payload: Omit<Project, "id" | "created_at" | "updated_at"> = {
      title: trimmedTitle,
      description: formState.description.trim(),
      status: formState.status,
      timezone: formState.timezone.trim() || DEFAULT_TIMEZONE,
      org_id: null,
      starts_at: toIsoOrNull(formState.starts_at),
      ends_at: toIsoOrNull(formState.ends_at),
      venue_name: toNullable(formState.venue_name),
      venue_address: toNullable(formState.venue_address),
      venue_info: toNullable(formState.venue_info),
      settings: null,
      active_at: null,
      floorplandata: createEmptyFloorplan(),
      members: [],
    };

    try {
      const project = await createProject.mutateAsync(payload);

      toast.success(`Created "${project.title}"`, {
        description: `Event ID: ${project.id}`,
        action: {
          label: "Open project",
          onClick: () => navigate(`/sandbox/${project.id}`),
        },
      });

      handleOpenChange(false);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to create project. Please try again.";
      toast.error(message);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="default" disabled={isSubmitting}>
          Create Project
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a project</DialogTitle>
          <DialogDescription>
            Provide the basic event details. You can refine everything later.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Project name *</Label>
            <Input
              id="title"
              name="title"
              value={formState.title}
              onChange={handleInputChange}
              placeholder="e.g. Spring Gala"
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formState.description}
              onChange={handleInputChange}
              placeholder="What is this event about?"
              disabled={isSubmitting}
              rows={3}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formState.status}
                onValueChange={handleStatusChange}
                disabled={isSubmitting}
              >
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((status) => (
                    <SelectItem
                      key={status}
                      value={status}
                      className="capitalize"
                    >
                      {formatStatus(status)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="timezone">Timezone</Label>
              <Input
                id="timezone"
                name="timezone"
                value={formState.timezone}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="starts_at">Start date</Label>
              <Input
                id="starts_at"
                name="starts_at"
                type="date"
                value={formState.starts_at}
                onChange={handleInputChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ends_at">End date</Label>
              <Input
                id="ends_at"
                name="ends_at"
                type="date"
                value={formState.ends_at}
                onChange={handleInputChange}
                disabled={isSubmitting}
                min={formState.starts_at || undefined}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="venue_name">Venue name</Label>
            <Input
              id="venue_name"
              name="venue_name"
              value={formState.venue_name}
              onChange={handleInputChange}
              placeholder="e.g. Riverside Convention Centre"
              disabled={isSubmitting}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="venue_address">Venue address</Label>
            <Input
              id="venue_address"
              name="venue_address"
              value={formState.venue_address}
              onChange={handleInputChange}
              placeholder="123 Example Street, Brisbane"
              disabled={isSubmitting}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="venue_info">Venue notes</Label>
            <Textarea
              id="venue_info"
              name="venue_info"
              value={formState.venue_info}
              onChange={handleInputChange}
              placeholder="Parking instructions, access notes, etc."
              disabled={isSubmitting}
              rows={3}
            />
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isSubmitting}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
              )}
              Create Project
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export const ProjectHeader = ({
  projects,
  setFilterValue,
}: ProjectHeaderProps) => {
  const [searchValue, setSearchValue] = React.useState("");
  const [isInputFocused, setIsInputFocused] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const filterProjectsByStatus = (status: (typeof STATUSES)[number]) =>
    projects.filter((project) => project.status === status);

  // Handle Cmd+K keyboard shortcut
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsInputFocused(true);
      } else if (e.key === "Escape" && isInputFocused) {
        e.preventDefault();
        inputRef.current?.blur();
        setIsInputFocused(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isInputFocused]);

  const handleBlur = () => {
    // Small delay to allow onSelect to fire first
    setTimeout(() => {
      setIsInputFocused(false);
    }, 150);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    // Prevent blur when clicking on dropdown items
    e.preventDefault();
  };

  return (
    <header className="flex flex-col py-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-left">
        <Typography.H1>Projects</Typography.H1>
        <Typography.Muted className="text-lg">
          Create, edit and manage your floorplans
        </Typography.Muted>
      </div>
      <div className="flex flex-col gap-2 items-end sm:flex-row sm:items-center">
        <div className="relative">
          <Command>
            <CommandInput
              ref={inputRef}
              placeholder="Search projects... (Ctrl/Cmd+K)"
              value={searchValue}
              onValueChange={(value) => {
                setSearchValue(value);
                setFilterValue(value);
              }}
              onFocus={() => setIsInputFocused(true)}
              onBlur={handleBlur}
            />
            {isInputFocused && (
              <CommandList
                className="absolute top-full left-0 right-0 z-50 mt-1 dark:bg-background/85 backdrop-blur-md bg-popover border rounded-md shadow-lg text-left"
                onMouseDown={handleMouseDown}
              >
                <CommandEmpty>No results found.</CommandEmpty>
                {STATUSES.map((status) => (
                  <React.Fragment key={status}>
                    <ProjectCommandGroup
                      title={status}
                      projects={filterProjectsByStatus(status)}
                    />
                  </React.Fragment>
                ))}
              </CommandList>
            )}
          </Command>
        </div>
        <CreateProjectDialog />
      </div>
    </header>
  );
};

function ProjectCommandGroup({
  title,
  projects,
}: {
  title: string;
  projects: Project[];
}) {
  const navigate = useNavigate();

  return (
    <CommandGroup className="capitalize" heading={title}>
      {projects.map((project) => (
        <CommandItem
          className="cursor-pointer capitalize"
          key={project.id}
          onSelect={() => navigate(`/sandbox/${project.id}`)}
        >
          {project.title}
        </CommandItem>
      ))}
    </CommandGroup>
  );
}
