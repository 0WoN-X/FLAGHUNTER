
"use client";

import { useState } from "react";

type Props = {
  slug: string;
};

type HintResult = {
  hint?: string;
  penalty?: number;
  alreadyUnlocked?: boolean;
  error?: string;
};

export default function HintsPanel({ slug }: Props) {
  const [hints, setHints] = useState<Record<number, HintResult>>({});
  const [loading, setLoading] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function unlockHint(position: number) {
    if (hints[position] || loading !== null) return;

    setLoading(position);
    setError("");

    try {
      const response = await fetch("/api/challenges/hint", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ slug, position }),
      });

      const data: HintResult = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Unable to unlock hint.");
        return;
      }

      setHints((previous) => ({
        ...previous,
        [position]: data,
      }));
    } catch {
      setError("Unable to connect to the server.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <section className="mt-8 rounded-xl border border-gray-700 bg-[#080d1a] p-5">
      <h2 className="text-xl font-bold text-cyan-400">
        Challenge Hints
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Unlock hints if you need help. Each hint deducts points.
      </p>

      <div className="mt-5 space-y-4">
        {[1, 2].map((position) => {
          const hint = hints[position];
          const percentage = position === 1 ? 10 : 20;

          return (
            <div
              key={position}
              className="rounded-lg border border-gray-700 bg-[#101827] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-white">
                    Hint {position}
                  </h3>

                  <p className="mt-1 text-xs text-yellow-400">
                    Penalty: {percentage}% of challenge points
                  </p>
                </div>

                {!hint && (
                  <button
                    type="button"
                    onClick={() => unlockHint(position)}
                    disabled={loading !== null}
                    className="rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-600 disabled:opacity-50"
                  >
                    {loading === position ? "Unlocking..." : "Unlock Hint"}
                  </button>
                )}

                {hint && (
                  <span className="text-sm font-semibold text-green-400">
                    Unlocked
                  </span>
                )}
              </div>

              {hint?.hint && (
                <div className="mt-4 rounded-lg bg-[#080d1a] p-4">
                  <p className="leading-7 text-gray-300">
                    {hint.hint}
                  </p>

                  <p className="mt-3 text-sm text-yellow-400">
                    Points deducted: {hint.penalty}
                  </p>

                  {hint.alreadyUnlocked && (
                    <p className="mt-1 text-xs text-gray-500">
                      Previously unlocked.
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <p className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}
    </section>
  );
}
