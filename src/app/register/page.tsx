
"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      setMessage(data.message);

      if (response.ok) {
        setName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080D1A] text-white flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md bg-[#101827] border border-white/10 rounded-2xl p-8">
        <a href="/" className="text-cyan-400 font-bold text-2xl">
          CyberArena
        </a>

        <h1 className="text-3xl font-bold mt-8">
          Create Account
        </h1>

        <p className="text-gray-400 mt-2">
          Join CyberArena and start your cybersecurity journey.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-sm mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
              autoComplete="name"
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">
              Student Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              required
              autoComplete="email"
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          {message && (
            <p
              role="status"
              className="text-sm text-cyan-400"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-bold py-3 rounded-lg transition"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-7 text-sm">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-cyan-400 hover:underline"
          >
            Sign In
          </a>
        </p>

        <a
          href="/"
          className="block text-center text-gray-500 text-sm mt-6 hover:text-cyan-400"
        >
          ← Back to Home
        </a>
      </div>
    </main>
  );
}
