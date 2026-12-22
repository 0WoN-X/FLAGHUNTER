"use client";

import { useState } from "react";

export default function ChallengeToggle({
  challengeId,
  initialActive,
}: {
  challengeId: number;
  initialActive: boolean;
}) {
  const [active, setActive] = useState(initialActive);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/challenges/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId, isActive: !active }),
      });

      if (!res.ok) throw new Error("Update failed");
      setActive(!active);
    } catch {
      alert("Could not update challenge");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className="rounded-lg bg-cyan-900 px-4 py-2 text-xs font-bold text-cyan-300 disabled:opacity-50"
    >
      {loading ? "Please wait..." : active ? "Deactivate" : "Activate"}
    </button>
  );
}
