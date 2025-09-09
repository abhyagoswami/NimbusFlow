"use client";

import * as React from "react";
import type { Project } from "@/types/Project";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

type EditProjectDetailsProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project;
  onSave: (updates: {
    title: string;
    description: string;
  }) => Promise<void> | void;
  isSaving?: boolean;
};

const EditProjectDetails: React.FC<EditProjectDetailsProps> = ({
  open,
  onOpenChange,
  project,
  onSave,
  isSaving,
}) => {
  const [title, setTitle] = React.useState(project.title);
  const [description, setDescription] = React.useState(
    project.description ?? "",
  );
  const [localSaving, setLocalSaving] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setTitle(project.title);
      setDescription(project.description ?? "");
    }
  }, [open, project.title, project.description]);

  const dirty =
    title.trim() !== (project.title ?? "").trim() ||
    (description ?? "").trim() !== (project.description ?? "").trim();

  const titleError = title.trim().length === 0 ? "Title is required" : null;
  const canSave = dirty && !titleError && !(isSaving ?? localSaving);

  const handleSave = async () => {
    if (!canSave) return;
    try {
      setLocalSaving(true);
      await onSave({
        title: title.trim(),
        description: (description ?? "").trim(),
      });
      onOpenChange(false);
    } finally {
      setLocalSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit project details</DialogTitle>
          <DialogDescription>
            Update the title and description for this project.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="project-title">Title</Label>
            <Input
              id="project-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a project title"
              autoFocus
            />
            {titleError && (
              <p className="text-xs text-destructive mt-1">{titleError}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="project-description">Description</Label>
            <Textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this project about?"
              rows={5}
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSaving ?? localSaving}
          >
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!canSave}>
            {(isSaving ?? localSaving) ? "Saving..." : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProjectDetails;
