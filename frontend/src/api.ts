export const API_URL: string =
  import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export type CheckIn = {
  id: number;
  user_id: number;
  check_in_date: string;
  submitted_at: string;
  items: Record<string, boolean>;
  notes: string | null;
  created_at: string;
};

export class AlreadySubmittedError extends Error {
  constructor() {
    super("You have already submitted today's check-in.");
    this.name = "AlreadySubmittedError";
  }
}

// Returns today's check-in, or null if none has been submitted yet.
export async function getTodayCheckIn(): Promise<CheckIn | null> {
  const response = await fetch(`${API_URL}/daily-check-ins/today`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Could not load today's check-in.");
  return response.json();
}

export async function createCheckIn(
  items: Record<string, boolean>,
  notes: string,
): Promise<CheckIn> {
  const response = await fetch(`${API_URL}/daily-check-ins`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, notes: notes.trim() || null }),
  });
  if (response.status === 409) throw new AlreadySubmittedError();
  if (!response.ok) throw new Error("Could not save your check-in. Please try again.");
  return response.json();
}
