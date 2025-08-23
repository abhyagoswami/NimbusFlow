export type Project = {
  id: string;
  title: string;
  description: string;
  status: "Planning" | "Active" | "Completed" | "Archived";
  createdAt: string;
  updatedAt: string;
  activeAt: string | null;
  members: string[]; // TODO: Replace with `User[]` type when available
};
