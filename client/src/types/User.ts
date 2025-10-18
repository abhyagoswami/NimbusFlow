export type User = {
  id: string;
  email: string;
  name: string;
  role: "staff" | "admin";
  phone?: string;
  created_at: string;
  updated_at?: string;
  token?: string;
  token_created?: string;
  token_expires?: string;
  event_members?: string[];
  events?: string[];
  tokens?: string[];
};
