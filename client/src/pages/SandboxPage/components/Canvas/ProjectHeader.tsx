import { useState } from "react";
import type { Project } from "@/types/Project";
import { Button } from "@/components/ui/button";
import EditProjectDetails from "@/pages/SandboxPage/components/Modals/EditProjectDetails";
import { Pen } from "lucide-react";

type ProjectHeaderProps = {
  project: Project;
  onSave?: (updates: {
    title: string;
    description: string;
  }) => void | Promise<void>;
};

export const ProjectHeader = ({ project, onSave }: ProjectHeaderProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2 rounded-md border border-border bg-card/90 text-card-foreground backdrop-blur px-3 py-2 shadow-sm">
      <div className="min-w-0">
        <div className="text-sm font-medium truncate">
          {project.title?.trim() || "Untitled Project"}
        </div>
      </div>

      <Button
        size="icon"
        variant="outline"
        onClick={() => setOpen(true)}
        aria-label="Edit project details"
      >
        <Pen className="size-4" />
      </Button>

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
