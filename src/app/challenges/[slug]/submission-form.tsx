
"use client";

import { useState, type FormEvent } from "react";

type Props = {
  slug: string;
};

type Result = {
  correct?: boolean;
  alreadySolved?: boolean;
  points?: number;
  message?: string;
  error?: string;
};

export default function SubmissionForm({ slug }: Props) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!answer.trim() || loading) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/challenges/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug,
          answer: answer.trim(),
        }),
      });

      const data: Result = await response.json();
      setResult(data);

      if (data.correct) {
        setAnswer("");
      }
    } catch {
      setResult({
        error: "تعذر الاتصال بالخادم. حاول مرة أخرى.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8 rounded-xl border border-gray-700 bg-[#080d1a] p-5">
      <h2 className="text-xl font-bold text-cyan-400">
        Submit Your Flag
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Enter the flag you found to complete this challenge.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <input
          type="text"
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="CYBERARENA{...}"
          maxLength={200}
          autoComplete="off"
          required
          className="w-full rounded-lg border border-gray-700 bg-[#101827] px-4 py-3 text-white outline-none focus:border-cyan-500"
        />

        <button
          type="submit"
          disabled={loading || !answer.trim()}
          className="w-full rounded-lg bg-cyan-600 px-4 py-3 font-bold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Checking..." : "Submit Flag"}
        </button>
      </form>

      {result?.correct && (
        <div className="mt-4 rounded-lg border border-green-800 bg-green-950/40 p-4 text-green-400">
          <p className="font-bold">Correct Answer!</p>
          <p className="mt-1 text-sm">{result.message}</p>
          {typeof result.points === "number" && (
            <p className="mt-2 font-bold">
              Points: {result.points}
            </p>
          )}
        </div>
      )}

      {result && !result.correct && (
        <div className="mt-4 rounded-lg border border-red-900 bg-red-950/30 p-4 text-red-400">
          {result.error ?? result.message ?? "Something went wrong."}
        </div>
      )}
    </div>
  );
}

