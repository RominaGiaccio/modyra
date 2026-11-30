import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { CheckinForm } from "../components/CheckinForm";
import { SuccessView } from "../components/SuccessView";
import {
  AlreadySubmittedError,
  createCheckIn,
  getTodayCheckIn,
  type CheckIn,
} from "../api";

type CheckinFormData = {
  items: Record<string, boolean>;
  notes: string;
};

export function DailyCheckinPage() {
  const [todayCheckIn, setTodayCheckIn] = useState<CheckIn | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    getTodayCheckIn()
      .then(setTodayCheckIn)
      .catch(() => setLoadError("Could not connect to the API. Is the backend running?"))
      .finally(() => setIsLoading(false));
  }, []);

  // Throws on failure so the form can show the error and re-enable the button.
  const handleSubmit = async (data: CheckinFormData) => {
    try {
      setTodayCheckIn(await createCheckIn(data.items, data.notes));
    } catch (error) {
      if (error instanceof AlreadySubmittedError) {
        // Another tab or device already saved it: show the saved one.
        const existing = await getTodayCheckIn().catch(() => null);
        if (existing) {
          setTodayCheckIn(existing);
          return;
        }
      }
      throw error;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-modyra-bg font-sans selection:bg-modyra-accent/20">
      <Header />

      <main className="flex-1 flex flex-col pt-4">
        {isLoading ? (
          <p className="text-center text-modyra-muted mt-12">Loading...</p>
        ) : loadError ? (
          <p className="text-center text-red-500 mt-12 px-6">{loadError}</p>
        ) : todayCheckIn ? (
          <SuccessView submitTime={new Date(todayCheckIn.submitted_at)} />
        ) : (
          <CheckinForm onSubmit={handleSubmit} />
        )}
      </main>
    </div>
  );
}
