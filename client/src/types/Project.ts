export type Project = {
  id: string;
  title: string;
  description: string;
  org_id: string | null;
  status: "planning" | "active" | "completed" | "archived";
  starts_at: string | null;
  ends_at: string | null;
  timezone: string;
  venue_name: string | null;
  venue_address: string | null;
  venue_info: string | null;
  settings: unknown | null;
  created_at: string;
  updated_at: string;
  active_at: string | null;
  floorplandata: Record<string, unknown>; // TODO: Define a proper type when available
  members: string[]; // TODO: Replace with `User[]` type when available
};
