import type { Guest } from "@/types/Guest";
import type { Project } from "@/types/Project";

export type Activity = {
  id: string;
  date: string;
  guest: Guest;
  project: Project;
};
