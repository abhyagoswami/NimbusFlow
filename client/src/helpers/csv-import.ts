/* eslint-disable @typescript-eslint/no-explicit-any */
import * as XLSX from "xlsx";
import { config } from "@/config";
import { toast } from "sonner";

export type GuestInput = {
  name: string;
  email?: string | null;
  event_id: string;
  guest_count?: number | string | null;
  tags?: unknown;
  dietary?: unknown;
  disability?: unknown;
  status?: string | null;
  notes?: string | null;
  role?: string | null;
};

const API_BASE_URL = config.apiBaseUrl;

// Download the CSV template
export async function downloadTemplate(): Promise<{
  blob: Blob;
  filename: string;
}> {
  const res = await fetch(`${API_BASE_URL}/csv/template`, { method: "GET" });
  if (!res.ok) throw new Error(`Template download failed (${res.status})`);
  const blob = await res.blob();
  const filename = "guest_import_template.csv";
  toast.success("Template downloaded successfully.");
  return { blob, filename };
}

// Parse a File (.csv or .xlsx) into GuestInput[] expected by the server.
export async function parseFileToGuests(
  file: File,
  eventIdOverride?: string,
): Promise<GuestInput[]> {
  const fileName = file.name.toLowerCase();
  const isCSV = fileName.endsWith(".csv");
  const isXLSX = fileName.endsWith(".xlsx");

  if (!isCSV && !isXLSX) {
    toast.error("Unsupported file type. Please upload a .csv or .xlsx file.");
    throw new Error();
  }

  // Read file as ArrayBuffer then let XLSX handle both CSV and XLSX
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const sheet = wb.Sheets[wb.SheetNames[0]];
  if (!sheet) {
    toast.error("Uploaded file has no sheets/data.");
    throw new Error();
  }

  // sheet_to_json on CSV or XLSX produces array of objects keyed by headers
  const rawRows = XLSX.utils.sheet_to_json<Record<string, any>>(sheet, {
    defval: "",
  });
  if (!Array.isArray(rawRows) || rawRows.length === 0) {
    toast.error("No rows found in uploaded file.");
    throw new Error();
  }

  const normalizeCount = (v: unknown) => {
    if (v === undefined || v === null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };

  const maybeJson = (v: unknown) => {
    if (v == null || v === "") return null;
    if (Array.isArray(v)) return v;
    if (typeof v !== "string") return v;
    try {
      return JSON.parse(v);
    } catch {
      return v; // keep raw string if not valid JSON
    }
  };

  // Map headers to the exact server fields (endpoint expects these keys)
  const guests: GuestInput[] = rawRows.map((r) => ({
    name: String(r.name ?? "").trim(),
    email: (r.email ?? "").toString().trim() || null,
    event_id: eventIdOverride?.trim() || r.event_id?.trim() || "",
    guest_count: normalizeCount(r.guest_count),
    tags: maybeJson(r.tags),
    dietary: maybeJson(r.dietary),
    disability: maybeJson(r.disability),
    status: (r.status ?? "").toString().trim() || null,
    notes: (r.notes ?? "").toString().trim() || null,
    role: (r.role ?? "").toString().trim() || null,
  }));

  // guest validation
  const errors: string[] = [];
  guests.forEach((g, i) => {
    if (!g.name) errors.push(`Row ${i + 1}: "name" is required.`);
    if (!g.event_id) errors.push(`Row ${i + 1}: "event_id" is required.`);
  });
  if (errors.length)
    throw new Error(`Validation failed:\n- ${errors.join("\n- ")}`);

  return guests;
}

// Upload parsed guests as JSON to server endpoint
export async function uploadGuests(
  guests: GuestInput[],
): Promise<{ message: string; count: number }> {
  const res = await fetch(`${API_BASE_URL}/csv/upload`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guests }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    toast.error(`Import failed: ${json.message || res.statusText}`);
    throw new Error();
  }
  toast.success(`Successfully imported ${json.count || 0} guests.`);
  return json as { message: string; count: number };
}

// parse and upload in one go
export async function importFile(
  file: File,
  eventIdOverride?: string,
): Promise<{ message: string; count: number }> {
  const guests = await parseFileToGuests(file, eventIdOverride);
  return uploadGuests(guests);
}
