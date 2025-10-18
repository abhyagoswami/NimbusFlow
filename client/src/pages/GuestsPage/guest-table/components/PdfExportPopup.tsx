/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProjects } from "@/hooks/useProjects";
import { useProjectContext } from "@/pages/GuestsPage/context/ProjectContext";
import { useGuestsByEvent } from "@/hooks/useGuests";
import type { Guest } from "@/types/Guest";
import { exportGuestsToPdf } from "@/helpers/pdf-export";

type Props = { onClose: () => void; onSuccess: () => void };

export function PdfExportPopup({ onClose, onSuccess }: Props) {
  const {
    selectedProject,
    setSelectedProject,
    projects: contextProjects,
  } = useProjectContext();
  const {
    data: fetchedProjects,
    isLoading: projectsLoading,
    refetch,
  } = useProjects();
  const projects = useMemo(
    () => (contextProjects?.length ? contextProjects : (fetchedProjects ?? [])),
    [contextProjects, fetchedProjects],
  );
  const [projectId, setProjectId] = useState(selectedProject?.id ?? "");
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "portrait",
  );
  const [nameFormat, setNameFormat] = useState<"initials" | "full">("initials");
  const [includeTags, setIncludeTags] = useState<boolean>(true);
  const [includeNotes, setIncludeNotes] = useState<boolean>(true);
  const [typewriterFont, setTypewriterFont] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedProject?.id) setProjectId(selectedProject.id);
  }, [selectedProject]);

  useEffect(() => {
    if (!projectId && projects.length) setProjectId(projects[0].id);
  }, [projectId, projects]);

  const { data: guests = [], isLoading: guestsLoading } =
    useGuestsByEvent(projectId);
  const projectTitle = projects.find((p) => p.id === projectId)?.title ?? "";

  const handleProjectChange = (value: string) => {
    setProjectId(value);
    const project = projects.find((p) => p.id === value);
    if (project) setSelectedProject(project);
  };

  const toInitials = (name: string) => {
    const parts = (name || "")
      .split(/\s+/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length === 0) return "";
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    const first = parts[0].charAt(0).toUpperCase();
    const last = parts[parts.length - 1].charAt(0).toUpperCase();
    return `${first}${last}`;
  };

  const previewRows = (guests as Guest[]).slice(0, 5).map((g) => ({
    initials: toInitials(g.name),
    name: g.name || "-",
    table_number: g.table_number ?? "-",
    tags: g.tags?.join(", ") || "-",
    dietary: g.dietary?.join(", ") || "-",
    disability: g.disability?.join(", ") || "-",
    notes: g.notes ?? "-",
  }));

  const handleExport = async () => {
    try {
      if (!projectId) {
        setMessage("Please select a project before exporting.");
        return;
      }
      await exportGuestsToPdf({
        guests: guests as Guest[],
        projectTitle,
        orientation,
        nameFormat,
        includeTags,
        includeNotes,
        typewriterFont,
      });
      onSuccess();
    } catch (err: any) {
      setMessage(err?.message ?? "Export failed");
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="project-select">Project *</Label>
        <div className="flex items-center gap-2">
          <Select value={projectId} onValueChange={handleProjectChange}>
            <SelectTrigger id="project-select" className="w-full">
              <SelectValue
                placeholder={
                  projectsLoading ? "Loading projects..." : "Select project"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button type="button" variant="outline" onClick={() => refetch()}>
            Refresh
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Page Orientation</Label>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={orientation === "portrait" ? "default" : "outline"}
            onClick={() => setOrientation("portrait")}
          >
            Portrait
          </Button>
          <Button
            type="button"
            variant={orientation === "landscape" ? "default" : "outline"}
            onClick={() => setOrientation("landscape")}
          >
            Landscape
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Name Format</Label>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={nameFormat === "initials" ? "default" : "outline"}
            onClick={() => setNameFormat("initials")}
          >
            Initials
          </Button>
          <Button
            type="button"
            variant={nameFormat === "full" ? "default" : "outline"}
            onClick={() => setNameFormat("full")}
          >
            Full Name
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Optional Columns</Label>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2">
            <Checkbox
              checked={includeTags}
              onCheckedChange={() => setIncludeTags((v) => !v)}
            />
            <span>Include Tags</span>
          </label>
          <label className="flex items-center gap-2">
            <Checkbox
              checked={includeNotes}
              onCheckedChange={() => setIncludeNotes((v) => !v)}
            />
            <span>Include Notes</span>
          </label>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          checked={typewriterFont}
          onCheckedChange={() => setTypewriterFont((v) => !v)}
        />
        <span>Typewriter Font</span>
      </div>

      <Separator />

      <div className="space-y-2">
        <Label>Preview</Label>
        <div className="border rounded-md overflow-hidden">
          <div className="p-3 font-semibold">{projectTitle || "Project"}</div>
          <Table className="table-fixed w-full">
            <TableHeader>
              <TableRow>
                {nameFormat === "initials" ? (
                  <TableHead>Initials</TableHead>
                ) : (
                  <TableHead>Name</TableHead>
                )}
                <TableHead>Table</TableHead>
                {includeTags && <TableHead>Tags</TableHead>}
                <TableHead>Dietary</TableHead>
                <TableHead>Disability</TableHead>
                {includeNotes && <TableHead>Notes</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {guestsLoading ? (
                <TableRow>
                  <TableCell colSpan={7}>Loading guests…</TableCell>
                </TableRow>
              ) : previewRows.length ? (
                previewRows.map((r, idx) => (
                  <TableRow key={idx}>
                    {nameFormat === "initials" ? (
                      <TableCell>{r.initials}</TableCell>
                    ) : (
                      <TableCell className="truncate max-w-[200px]">
                        {r.name}
                      </TableCell>
                    )}
                    <TableCell>{r.table_number}</TableCell>
                    {includeTags && (
                      <TableCell className="truncate max-w-[200px]">
                        {r.tags}
                      </TableCell>
                    )}
                    <TableCell className="truncate max-w-[200px]">
                      {r.dietary}
                    </TableCell>
                    <TableCell className="truncate max-w-[200px]">
                      {r.disability}
                    </TableCell>
                    {includeNotes && (
                      <TableCell className="truncate max-w-[240px]">
                        {r.notes}
                      </TableCell>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7}>No guests for preview.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <div className="p-2 text-xs text-muted-foreground">
            Showing up to 5 rows as preview
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          {guestsLoading
            ? "Loading guests..."
            : `${(guests as Guest[]).length} guests`}
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button onClick={handleExport} disabled={guestsLoading || !projectId}>
            Export PDF
          </Button>
        </div>
      </div>

      {message && <p className="text-sm text-muted-foreground">{message}</p>}
    </div>
  );
}
