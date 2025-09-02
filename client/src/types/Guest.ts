export type Guest = {
  id: string;
  name: string;
  email: string;
  status: "invited" | "accepted" | "declined" | "staff";
  tags: string[];
  constraints: string[];
  notes: string;
  createdAt: string;
  role: "admin" | "planner" | "guest";
  numberOfGuests: number; // minimum 1 if guest and accepted
};
