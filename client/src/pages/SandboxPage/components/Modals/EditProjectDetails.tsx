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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { H4, Small } from "@/components/ui/typography";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar, MapPin, User, CalendarIcon, Clock } from "lucide-react";
import { format } from "date-fns";

type ProjectFormData = {
  title: string;
  description: string;
  status: "planning" | "active" | "completed" | "archived";
  starts_at: Date | undefined;
  starts_at_time: string;
  ends_at: Date | undefined;
  ends_at_time: string;
  timezone: string;
  venue_name: string;
  venue_address: string;
  venue_info: string;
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

type EditProjectDetailsProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project;
  onSave: (updates: ProjectSaveData) => Promise<void> | void;
  isSaving?: boolean;
};

const EditProjectDetails: React.FC<EditProjectDetailsProps> = ({
  open,
  onOpenChange,
  project,
  onSave,
  isSaving,
}) => {
  // Form state
  const [formData, setFormData] = React.useState<ProjectFormData>({
    title: project.title,
    description: project.description ?? "",
    status: project.status,
    starts_at: project.starts_at ? new Date(project.starts_at) : undefined,
    starts_at_time: project.starts_at
      ? format(new Date(project.starts_at), "HH:mm")
      : "09:00",
    ends_at: project.ends_at ? new Date(project.ends_at) : undefined,
    ends_at_time: project.ends_at
      ? format(new Date(project.ends_at), "HH:mm")
      : "17:00",
    timezone: project.timezone,
    venue_name: project.venue_name ?? "",
    venue_address: project.venue_address ?? "",
    venue_info: project.venue_info ?? "",
  });

  const [localSaving, setLocalSaving] = React.useState(false);

  // Reset form when dialog opens
  React.useEffect(() => {
    if (open) {
      setFormData({
        title: project.title,
        description: project.description ?? "",
        status: project.status,
        starts_at: project.starts_at ? new Date(project.starts_at) : undefined,
        starts_at_time: project.starts_at
          ? format(new Date(project.starts_at), "HH:mm")
          : "09:00",
        ends_at: project.ends_at ? new Date(project.ends_at) : undefined,
        ends_at_time: project.ends_at
          ? format(new Date(project.ends_at), "HH:mm")
          : "17:00",
        timezone: project.timezone,
        venue_name: project.venue_name ?? "",
        venue_address: project.venue_address ?? "",
        venue_info: project.venue_info ?? "",
      });
    }
  }, [open, project]);

  // Form validation
  const titleError =
    formData.title.trim().length === 0 ? "Title is required" : null;
  const dateError =
    formData.starts_at &&
    formData.ends_at &&
    formData.starts_at > formData.ends_at
      ? "End date must be after start date"
      : null;

  // Check if form is dirty
  const isDirty = React.useMemo(() => {
    const projectStartsAt = project.starts_at
      ? new Date(project.starts_at)
      : undefined;
    const projectEndsAt = project.ends_at
      ? new Date(project.ends_at)
      : undefined;
    const projectStartsAtTime = project.starts_at
      ? format(new Date(project.starts_at), "HH:mm")
      : "09:00";
    const projectEndsAtTime = project.ends_at
      ? format(new Date(project.ends_at), "HH:mm")
      : "17:00";

    return (
      formData.title.trim() !== project.title.trim() ||
      formData.description.trim() !== (project.description ?? "").trim() ||
      formData.status !== project.status ||
      formData.starts_at?.getTime() !== projectStartsAt?.getTime() ||
      formData.starts_at_time !== projectStartsAtTime ||
      formData.ends_at?.getTime() !== projectEndsAt?.getTime() ||
      formData.ends_at_time !== projectEndsAtTime ||
      formData.timezone !== project.timezone ||
      formData.venue_name.trim() !== (project.venue_name ?? "").trim() ||
      formData.venue_address.trim() !== (project.venue_address ?? "").trim() ||
      formData.venue_info.trim() !== (project.venue_info ?? "").trim()
    );
  }, [formData, project]);

  const canSave =
    isDirty && !titleError && !dateError && !(isSaving ?? localSaving);

  const handleInputChange = (field: keyof ProjectFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (
    field: "starts_at" | "ends_at",
    date: Date | undefined,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: date }));
  };

  const handleTimeChange = (
    field: "starts_at_time" | "ends_at_time",
    time: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: time }));
  };

  const handleSave = async () => {
    if (!canSave) return;
    try {
      setLocalSaving(true);

      // Convert dates back to ISO strings for the API
      const saveData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        status: formData.status,
        starts_at:
          formData.starts_at && formData.starts_at_time
            ? new Date(
                `${format(formData.starts_at, "yyyy-MM-dd")}T${formData.starts_at_time}`,
              ).toISOString()
            : "",
        ends_at:
          formData.ends_at && formData.ends_at_time
            ? new Date(
                `${format(formData.ends_at, "yyyy-MM-dd")}T${formData.ends_at_time}`,
              ).toISOString()
            : "",
        timezone: formData.timezone,
        venue_name: formData.venue_name.trim(),
        venue_address: formData.venue_address.trim(),
        venue_info: formData.venue_info.trim(),
      };

      await onSave(saveData);
      onOpenChange(false);
    } catch (error) {
      console.error("Failed to save project:", error);
    } finally {
      setLocalSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Edit Project Details</DialogTitle>
          <DialogDescription>
            Update all aspects of your project including basic information,
            event details, and venue information.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-6">
            {/* Basic Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <H4>Basic Information</H4>
              </div>

              <div className="grid gap-4 pl-6">
                <div className="grid gap-2">
                  <Label htmlFor="project-title">Title *</Label>
                  <Input
                    id="project-title"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    placeholder="Enter a project title"
                    autoFocus
                  />
                  {titleError && (
                    <Small className="text-destructive">{titleError}</Small>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="project-description">Description</Label>
                  <Textarea
                    id="project-description"
                    value={formData.description}
                    onChange={(e) =>
                      handleInputChange("description", e.target.value)
                    }
                    placeholder="What is this project about?"
                    rows={3}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="project-status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      handleInputChange("status", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select project status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="planning">Planning</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* Event Details Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <H4>Event Details</H4>
              </div>

              <div className="grid gap-6 pl-6">
                <div className="grid gap-6">
                  <div className="grid gap-3">
                    <Label>Start Date & Time</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.starts_at ? (
                              format(formData.starts_at, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={formData.starts_at}
                            onSelect={(date) =>
                              handleDateChange("starts_at", date)
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <Input
                          type="time"
                          value={formData.starts_at_time}
                          onChange={(e) =>
                            handleTimeChange("starts_at_time", e.target.value)
                          }
                          className="w-28"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    <Label>End Date & Time</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.ends_at ? (
                              format(formData.ends_at, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={formData.ends_at}
                            onSelect={(date) =>
                              handleDateChange("ends_at", date)
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <Input
                          type="time"
                          value={formData.ends_at_time}
                          onChange={(e) =>
                            handleTimeChange("ends_at_time", e.target.value)
                          }
                          className="w-28"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {dateError && (
                  <Small className="text-destructive">{dateError}</Small>
                )}

                <div className="grid gap-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={formData.timezone}
                    onValueChange={(value) =>
                      handleInputChange("timezone", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Australia/Brisbane">
                        Australia/Brisbane
                      </SelectItem>
                      <SelectItem value="Australia/Sydney">
                        Australia/Sydney
                      </SelectItem>
                      <SelectItem value="Australia/Melbourne">
                        Australia/Melbourne
                      </SelectItem>
                      <SelectItem value="Australia/Perth">
                        Australia/Perth
                      </SelectItem>
                      <SelectItem value="Australia/Adelaide">
                        Australia/Adelaide
                      </SelectItem>
                      <SelectItem value="Pacific/Auckland">
                        Pacific/Auckland
                      </SelectItem>
                      <SelectItem value="America/New_York">
                        America/New_York
                      </SelectItem>
                      <SelectItem value="America/Los_Angeles">
                        America/Los_Angeles
                      </SelectItem>
                      <SelectItem value="Europe/London">
                        Europe/London
                      </SelectItem>
                      <SelectItem value="UTC">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <Separator />

            {/* Venue Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <H4>Venue Information</H4>
              </div>

              <div className="grid gap-4 pl-6">
                <div className="grid gap-2">
                  <Label htmlFor="venue-name">Venue Name</Label>
                  <Input
                    id="venue-name"
                    value={formData.venue_name}
                    onChange={(e) =>
                      handleInputChange("venue_name", e.target.value)
                    }
                    placeholder="Enter venue name"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="venue-address">Venue Address</Label>
                  <Input
                    id="venue-address"
                    value={formData.venue_address}
                    onChange={(e) =>
                      handleInputChange("venue_address", e.target.value)
                    }
                    placeholder="Enter venue address"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="venue-info">
                    Additional Venue Information
                  </Label>
                  <Textarea
                    id="venue-info"
                    value={formData.venue_info}
                    onChange={(e) =>
                      handleInputChange("venue_info", e.target.value)
                    }
                    placeholder="Parking information, special instructions, etc."
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        <DialogFooter className="gap-2 pt-4">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSaving ?? localSaving}
          >
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!canSave}>
            {(isSaving ?? localSaving) ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProjectDetails;
