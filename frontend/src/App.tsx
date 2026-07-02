import { useEffect, useState } from "react";
import "./App.css";

type HealthResponse = {
  status: string;
};

function App() {
  const [apiStatus, setApiStatus] = useState<string>("Checking...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API response was not ok");
        }

        return response.json();
      })
      .then((data: HealthResponse) => {
        setApiStatus(data.status);
      })
      .catch(() => {
        setError("Could not connect to the API");
        setApiStatus("offline");
      });
  }, []);

  const isApiOnline = apiStatus === "ok";

  return (
    <main className="app">
      <section className="hero-card">
        <p className="eyebrow">Personal check-in app</p>

        <h1>Modyra</h1>

        <p className="description">
          Track your mood, habits, goals and daily wellbeing patterns with
          simple check-ins and AI-powered insights.
        </p>

        <div className="status-card">
          <span className={isApiOnline ? "status-dot online" : "status-dot"} />

          <div>
            <p className="status-label">Backend status</p>
            <p className="status-value">{apiStatus}</p>
          </div>
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="features">
          <span>Daily check-ins</span>
          <span>Habit tracking</span>
          <span>AI insights</span>
        </div>
      </section>
    </main>
  );
}

export default App;