import { Button } from "@/components/ui/button";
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
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import React from "react";
import type { Guest } from "@/types/Guest";
import { useProjectContext } from "@/pages/GuestsPage/context/ProjectContext/useProjectContext";

type InviteGuestFormProps = {
  onClose: () => void;
  onSubmit: (guestData: Omit<Guest, "id" | "created_at">) => void;
};

export type GuestFormData = Omit<Guest, "id" | "created_at">;

const DEFAULT_FORM: GuestFormData = {
  name: "",
  email: "",
  event_id: "", // Will be set from context
  status: "invited",
  role: "guest",
  guest_count: 1,
  table_number: null,
  tags: [],
  constraints: [],
  notes: null,
  claim_code: "", // Empty string as specified
};

export const InviteGuestForm = ({
  onClose,
  onSubmit,
}: InviteGuestFormProps) => {
  const { selectedProject, projects, setSelectedProject } = useProjectContext();
  const [guestForm, setGuestForm] = React.useState<GuestFormData>(() => ({
    ...DEFAULT_FORM,
    event_id: selectedProject?.id || "", // Use selected project ID
  }));
  const [newTag, setNewTag] = React.useState("");
  const [newConstraint, setNewConstraint] = React.useState("");

  // Update event_id when selected project changes
  React.useEffect(() => {
    if (selectedProject) {
      setGuestForm((prev) => ({
        ...prev,
        event_id: selectedProject.id,
      }));
    }
  }, [selectedProject]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Set status based on role
    const finalGuestData = {
      ...guestForm,
      status:
        guestForm.role === "admin" || guestForm.role === "planner"
          ? "staff"
          : "invited",
    } as const;

    onSubmit(finalGuestData);
    // setGuestForm(DEFAULT_FORM);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setGuestForm((prev) => ({
      ...prev,
      [name]: name === "notes" ? value || null : value,
    }));
  };

  const handleRoleChange = (value: "admin" | "planner" | "guest") => {
    setGuestForm((prev) => ({ ...prev, role: value }));
  };

  const handleGuestCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const count = parseInt(e.target.value) || 1;
    setGuestForm((prev) => ({ ...prev, guest_count: Math.max(1, count) }));
  };

  const addTag = () => {
    if (newTag.trim() && !guestForm.tags.includes(newTag.trim())) {
      setGuestForm((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag("");
    }
  };

  const removeTag = (tag: string) => {
    setGuestForm((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tag),
    }));
  };

  const addConstraint = () => {
    if (
      newConstraint.trim() &&
      !guestForm.constraints.includes(newConstraint.trim())
    ) {
      setGuestForm((prev) => ({
        ...prev,
        constraints: [...prev.constraints, newConstraint.trim()],
      }));
      setNewConstraint("");
    }
  };

  const removeConstraint = (constraintToRemove: string) => {
    setGuestForm((prev) => ({
      ...prev,
      constraints: prev.constraints.filter(
        (constraint) => constraint !== constraintToRemove,
      ),
    }));
  };

  const handleReset = () => {
    const resetForm = {
      ...DEFAULT_FORM,
      event_id: selectedProject?.id || "",
    };
    setGuestForm(resetForm);
    setNewTag("");
    setNewConstraint("");
  };

  const handleProjectChange = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      setSelectedProject(project);
      setGuestForm((prev) => ({
        ...prev,
        event_id: projectId,
      }));
    }
  };

  // Check if form has any data
  const hasFormData =
    guestForm.name.trim() !== "" ||
    guestForm.email.trim() !== "" ||
    guestForm.tags.length > 0 ||
    guestForm.constraints.length > 0 ||
    (guestForm.notes && guestForm.notes.trim() !== "");

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">
          Name *
        </Label>
        <Input
          id="name"
          name="name"
          value={guestForm.name}
          onChange={handleInputChange}
          className="col-span-3"
          placeholder="Guest Lastname"
          required
        />
      </div>

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="email" className="text-right">
          Email *
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          value={guestForm.email}
          onChange={handleInputChange}
          className="col-span-3"
          placeholder="guest@example.com"
          required
        />
      </div>

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="project" className="text-right">
          Project *
        </Label>
        <Select value={guestForm.event_id} onValueChange={handleProjectChange}>
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select project" />
          </SelectTrigger>
          <SelectContent>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {project.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="role" className="text-right">
          Role
        </Label>
        <Select value={guestForm.role} onValueChange={handleRoleChange}>
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="guest">Guest</SelectItem>
            <SelectItem value="planner">Planner</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="guest_count" className="text-start">
          Guest Count
        </Label>
        <Input
          id="guest_count"
          name="guest_count"
          type="number"
          min="1"
          value={guestForm.guest_count}
          onChange={handleGuestCountChange}
          className="col-span-3"
          placeholder="Number of guests"
        />
      </div>

      <div className="grid grid-cols-4 items-start gap-4">
        <Label htmlFor="tags" className="text-right pt-2">
          Tags
        </Label>
        <div className="col-span-3 space-y-2">
          <div className="flex gap-2 items-center">
            <Input
              id="tags"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="Keynote speaker"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTag();
                }
              }}
            />
            <Button type="button" onClick={addTag} size="sm">
              Add
            </Button>
          </div>
          {guestForm.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {guestForm.tags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="flex items-center gap-1"
                >
                  {tag}
                  <span>
                    <X
                      className="h-3 w-3 cursor-pointer hover:text-destructive"
                      onClick={() => removeTag(tag)}
                    />
                  </span>
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 items-start gap-4">
        <Label htmlFor="constraints" className="text-right pt-2">
          Constraints
        </Label>
        <div className="col-span-3 space-y-2">
          <div className="flex gap-2 items-center">
            <Input
              id="constraints"
              value={newConstraint}
              onChange={(e) => setNewConstraint(e.target.value)}
              placeholder="Vegetarian, Wheelchair"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addConstraint();
                }
              }}
            />
            <Button type="button" onClick={addConstraint} size="sm">
              Add
            </Button>
          </div>
          {guestForm.constraints.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {guestForm.constraints.map((constraint, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="flex items-center gap-1"
                >
                  {constraint}
                  <span>
                    <X
                      className="h-3 w-3 cursor-pointer hover:text-destructive"
                      onClick={() => removeConstraint(constraint)}
                    />
                  </span>
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 items-start gap-4">
        <Label htmlFor="notes" className="text-right pt-2">
          Notes
        </Label>
        <Textarea
          id="notes"
          name="notes"
          value={guestForm.notes || ""}
          onChange={handleInputChange}
          className="col-span-3"
          placeholder="Any special notes or dietary requirements..."
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={handleReset}
          disabled={!hasFormData}
        >
          Reset
        </Button>
        <Button type="submit">Send Invitation</Button>
      </div>
    </form>
  );
};
