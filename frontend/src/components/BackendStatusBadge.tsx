import { useEffect, useState } from "react";
import { API_URL } from "../api";

type HealthResponse = { 
  status: string; 
};

export function BackendStatusBadge() { 
  const [apiStatus, setApiStatus] = useState<string>("Checking..."); 
  const [error, setError] = useState<string | null>(null); 

  useEffect(() => { 
    fetch(`${API_URL}/health`)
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
    <div
      title={error ?? "Backend connected"} 
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-modyra-border/40 text-xs font-medium text-modyra-muted"
    >
      <div
        className={`w-1.5 h-1.5 rounded-full ${
          isApiOnline ? "bg-modyra-accent" : "bg-red-400"
        }`} 
      />

      {isApiOnline ? "Synced" : apiStatus} 
    </div>
  );
}