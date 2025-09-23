export type Key =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "D"
  | "⏎";

export const applyKey = (s: string, k: Key, max = 6) => {
  if (k === "D") return s.slice(0, -1); // backspace
  if (k === "⏎") return s; // submit
  if (s.length < max) return s + String(k); // append digit
  return s;
};
