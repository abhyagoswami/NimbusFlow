/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { downloadTemplate, importFile } from "@/helpers/csv-import";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProjects } from "@/hooks/useProjects";
import { guestsKeys } from "@/hooks/useGuests";
import { useProjectContext } from "@/pages/GuestsPage/context/ProjectContext/useProjectContext";

type Props = { onSuccess: () => void; onClose: () => void };

export const CsvImportPopup = ({ onSuccess, onClose }: Props) => {
  const queryClient = useQueryClient();
  //state for file chosen under Upload File
  const [selectedFile, setSelectedFile] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  //states for selecting project
  const [message, setMessage] = useState<string | null>(null);
  const {
    selectedProject,
    setSelectedProject,
    projects: contextProjects,
  } = useProjectContext();
  const { data: fetchedProjects, isLoading, refetch } = useProjects();
  const projects = useMemo(
    () => (contextProjects?.length ? contextProjects : (fetchedProjects ?? [])),
    [contextProjects, fetchedProjects],
  );
  const [projectId, setProjectId] = useState(selectedProject?.id ?? "");
  //functions for selecting project
  useEffect(() => {
    if (selectedProject?.id) setProjectId(selectedProject.id);
  }, [selectedProject]);
  useEffect(() => {
    if (!projectId && projects.length) setProjectId(projects[0].id);
  }, [projectId, projects]);

  //handling template for example header structure
  const handleDownloadTemplate = async () => {
    const { blob, filename } = await downloadTemplate();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  //handling project dropdown switch
  const handleProjectChange = (value: string) => {
    setProjectId(value);
    const project = projects.find((p) => p.id === value);
    if (project) setSelectedProject(project);
  };

  //handling rudimentary file upload
  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fileInput = fileInputRef.current;
    if (!fileInput || !fileInput.files?.[0]) {
      setMessage("Please select a file before uploading.");
      return;
    }
    if (!projectId) {
      setMessage("Please select a project before uploading.");
      return;
    }

    try {
      const result = await importFile(fileInput.files[0], projectId);
      await queryClient.invalidateQueries({ queryKey: guestsKeys.lists() });
      if (projectId) {
        await queryClient.invalidateQueries({
          queryKey: guestsKeys.byEvent(projectId),
        });
      }
      setMessage(result.message ?? "Guests imported successfully");
      onSuccess();
      setSelectedFile("");
      if (fileInput) fileInput.value = "";
    } catch (err: any) {
      setMessage(err?.message ?? "Upload failed");
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setSelectedFile(file ? file.name : "");
  };

  return (
    <div className="space-y-5">
      <Button variant="outline" onClick={handleDownloadTemplate}>
        Download CSV Template
      </Button>

      <Separator />

      <div className="space-y-2">
        <Label htmlFor="project-select">Project *</Label>
        <div className="flex items-center gap-2">
          <Select value={projectId} onValueChange={handleProjectChange}>
            <SelectTrigger id="project-select" className="w-full">
              <SelectValue
                placeholder={isLoading ? "Loading projects…" : "Select project"}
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
          {/*refresh might not be necessary if it gets in the way*/}
          <Button type="button" variant="outline" onClick={() => refetch()}>
            Refresh
          </Button>
        </div>
      </div>

      <Separator />

      <form className="space-y-4" onSubmit={handleUpload}>
        <div className="space-y-2">
          <Label htmlFor="guest-import-file">
            Upload completed file (.csv or .xlsx)
          </Label>
          <div className="flex items-center gap-2">
            <Input
              ref={fileInputRef}
              id="guest-import-file"
              name="file"
              type="file"
              accept=".csv,.xlsx"
              required
              className="hidden"
              onChange={handleFileChange}
            />
            <Button
              type="button"
              variant="secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              {" "}
              Choose File{" "}
            </Button>
            {selectedFile && (
              <span className="text-sm text-muted-foreground truncate max-w-[200px]">
                {selectedFile}
              </span>
            )}
          </div>
        </div>

        <Button
          type="submit"
          disabled={!selectedFile || !projectId}
          className="w-full"
        >
          Upload Guests
        </Button>
        <div className="flex justify-end">
          <Button type="button" variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>
      </form>
      {message && <p className="text-sm text-muted-foreground">{message}</p>}
    </div>
  );
};
