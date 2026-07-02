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

  return (
    <main>
      <h1>Modyra</h1>
      <p>AI-powered personal check-in app.</p>

      <section>
        <h2>Backend status</h2>
        <p>Status: {apiStatus}</p>

        {error && <p>{error}</p>}
      </section>
    </main>
  );
}

export default App;