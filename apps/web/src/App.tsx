import { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export default function App() {
  const [health, setHealth] = useState<string>("checking…");

  useEffect(() => {
    fetch(`${API_BASE}/health`)
      .then((r) => r.json())
      .then((d) => setHealth(d.status ?? "unknown"))
      .catch(() => setHealth("unreachable"));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold mb-2">Voice SaaS Starter</h1>
        <p className="text-sm text-gray-500 mb-6">
          API base: <code>{API_BASE}</code>
        </p>

        <div className="rounded-lg border p-4">
          <p className="text-sm">API /health: <b>{health}</b></p>
        </div>

        <div className="mt-6 text-xs text-gray-400">
          Now hook this up to your Claude prompts for Sprint 0 → 1.
        </div>
      </div>
    </div>
  );
}
