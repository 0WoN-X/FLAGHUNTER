
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setMessage("Invalid email or password.");
        return;
      }

      window.location.href = "/";
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080D1A] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#101827] border border-white/10 rounded-2xl p-8">
        <a href="/" className="text-cyan-400 font-bold text-2xl">
          CyberArena
        </a>

        <h1 className="text-3xl font-bold mt-8">
          Welcome Back
        </h1>

        <p className="text-gray-400 mt-2">
          Sign in to continue your cybersecurity journey.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-sm mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              autoComplete="email"
              required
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
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full bg-[#080D1A] border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
            />
          </div>

          {message && (
            <p role="alert" className="text-sm text-red-400">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-black font-bold py-3 rounded-lg transition"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-gray-400 mt-7 text-sm">
          Don't have an account?{" "}
          <a href="/register" className="text-cyan-400 hover:underline">
            Create Account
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
