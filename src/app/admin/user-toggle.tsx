
"use client";

import { useState } from "react";

type UserToggleProps = {
  userId: number;
  initialActive: boolean;
  isSelf: boolean;
};

export default function UserToggle({
  userId,
  initialActive,
  isSelf,
}: UserToggleProps) {
  const [isActive, setIsActive] = useState(initialActive);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function toggleUser() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/users/toggle", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          isActive: !isActive,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Operation failed");
        return;
      }

      setIsActive(data.isActive);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={toggleUser}
        disabled={loading || isSelf}
        title={isSelf ? "You cannot deactivate your own account" : ""}
        className={`rounded-lg px-4 py-2 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
          isActive
            ? "border border-red-800 bg-red-950/40 text-red-400 hover:bg-red-950"
            : "border border-green-800 bg-green-950/40 text-green-400 hover:bg-green-950"
        }`}
      >
        {loading
          ? "Please wait..."
          : isActive
            ? "Deactivate"
            : "Activate"}
      </button>

      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}
