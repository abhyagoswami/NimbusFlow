import { useState } from "react";
import type { Project } from "@/types/Project";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import EditProjectDetails from "@/pages/SandboxPage/components/Modals/EditProjectDetails";
import { Pen, MapPin, Calendar, Trash } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const DeleteConfirmationDialog = ({
  title,
  onConfirm,
}: {
  title: string;
  onConfirm: () => void | Promise<void> | undefined;
}) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="icon" variant="destructive" aria-label="Delete project">
          <Trash className="h-3.5 w-3.5" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you want to delete "{title}"?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the event
            and remove all data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

type ProjectSaveData = {
  title: string;
  description: string;
  status: "planning" | "active" | "completed" | "archived";
  starts_at: string;
  ends_at: string;
  timezone: string;
  venue_name: string;
  venue_address: string;
  venue_info: string;
};

type ProjectHeaderProps = {
  project: Project;
  onSave: (updates: ProjectSaveData) => void | Promise<void>;
  onDelete: () => void | Promise<void>;
};

const getStatusColor = (status: Project["status"]) => {
  switch (status) {
    case "planning":
      return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800";
    case "active":
      return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800";
    case "completed":
      return "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800";
    case "archived":
      return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/20 dark:text-gray-300 dark:border-gray-800";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-900/20 dark:text-gray-300 dark:border-gray-800";
  }
};

const getStatusIcon = (status: Project["status"]) => {
  switch (status) {
    case "planning":
      return <Calendar className="h-3 w-3" />;
    case "active":
      return (
        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
      );
    case "completed":
      return <div className="h-2 w-2 rounded-full bg-purple-500" />;
    case "archived":
      return <div className="h-2 w-2 rounded-full bg-gray-400" />;
    default:
      return null;
  }
};

export const ProjectHeader = ({
  project,
  onSave,
  onDelete,
}: ProjectHeaderProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-w-70 max-w-md rounded-lg border border-border bg-card/95 text-card-foreground backdrop-blur-sm px-4 py-3 shadow-lg text-start">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold truncate">
            {project.title?.trim() || "Untitled Project"}
          </h2>
        </div>

        <div className="flex gap-2 items-center">
          <DeleteConfirmationDialog
            title={project.title}
            onConfirm={onDelete}
          />
          <Button
            size="icon"
            variant="outline"
            onClick={() => setOpen(true)}
            aria-label="Edit project details"
            className=""
          >
            <Pen className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className={cn(
              "text-xs font-medium px-2 py-1 border",
              getStatusColor(project.status),
            )}
          >
            <span className="flex items-center gap-1.5">
              {getStatusIcon(project.status)}
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </span>
          </Badge>
        </div>

        {(project.venue_name || project.venue_address) && (
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3 mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1">
              {project.venue_name && (
                <div className="font-medium text-foreground truncate">
                  {project.venue_name}
                </div>
              )}
              {project.venue_address && (
                <div className="truncate">{project.venue_address}</div>
              )}
            </div>
          </div>
        )}
      </div>

      <EditProjectDetails
        open={open}
        onOpenChange={setOpen}
        project={project}
        onSave={async (updates) => {
          await onSave?.(updates);
          setOpen(false);
        }}
      />
    </div>
  );
};
