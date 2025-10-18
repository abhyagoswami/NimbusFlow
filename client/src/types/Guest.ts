export type Guest = {
  id: string;
  name: string;
  email: string;
  event_id: string;
  status: "invited" | "accepted" | "declined" | "staff";
  role: "admin" | "planner" | "guest";
  guest_count: number;
  table_number: number | null;
  tags: string[];
  dietary: string[];
  disability: string[];
  notes: string | null;
  claim_code: string;
  created_at: string;
};
