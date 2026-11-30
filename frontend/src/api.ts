export const API_URL: string =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export type CatalogItem = { key: string; label: string };
export type CatalogScale = { key: string; label: string; levels: string[] };
export type CatalogCategory = {
  key: string;
  label: string;
  scales: CatalogScale[];
  items: CatalogItem[];
};
export type Catalog = { mood: CatalogScale; categories: CatalogCategory[] };

export type CheckInInput = {
  mood: number;
  scales: Record<string, number>;
  items: Record<string, boolean>;
  good_things: string | null;
  bad_things: string | null;
  improvements: string | null;
  gratitude: string | null;
  notes: string | null;
};

export type CheckIn = CheckInInput & {
  id: number;
  user_id: number;
  check_in_date: string;
  submitted_at: string;
  created_at: string;
};

export class AlreadySubmittedError extends Error {
  constructor() {
    super("You have already submitted today's check-in.");
    this.name = "AlreadySubmittedError";
  }
}

export async function getCatalog(): Promise<Catalog> {
  const response = await fetch(`${API_URL}/check-in-catalog`);
  if (!response.ok) throw new Error("Could not load the check-in items.");
  return response.json();
}

// Returns today's check-in, or null if none has been submitted yet.
export async function getTodayCheckIn(): Promise<CheckIn | null> {
  const response = await fetch(`${API_URL}/daily-check-ins/today`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Could not load today's check-in.");
  return response.json();
}

export async function createCheckIn(input: CheckInInput): Promise<CheckIn> {
  const response = await fetch(`${API_URL}/daily-check-ins`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (response.status === 409) throw new AlreadySubmittedError();
  if (!response.ok) throw new Error("Could not save your check-in. Please try again.");
  return response.json();
}
