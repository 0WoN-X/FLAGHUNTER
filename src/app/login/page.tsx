"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import Logo from "@/components/logo";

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
    <main className="flex min-h-screen items-center justify-center bg-[#080D1A] px-6 py-10 text-white">
      <div className="w-full max-w-md">
        <Link href="/" className="mx-auto mb-6 block w-fit">
          <Logo variant="full" size={170} priority />
        </Link>

        <div className="rounded-2xl border border-cyan-500/20 bg-[#101827] p-8 shadow-[0_0_60px_-15px_rgba(34,211,238,0.35)]">
          <p className="font-mono text-sm text-cyan-400">$ sign_in</p>

          <h1 className="mt-2 text-3xl font-extrabold">Welcome Back</h1>

          <p className="mt-2 text-gray-400">
            Sign in to continue your cybersecurity journey.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-gray-300">
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                autoComplete="email"
                required
                className="w-full rounded-lg border border-white/10 bg-[#080D1A] px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm text-gray-300">
                Password
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-white/10 bg-[#080D1A] px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-cyan-400"
              />
            </div>

            {message && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-cyan-500 py-3 font-bold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-cyan-400 hover:underline">
              Create Account
            </Link>
          </p>
        </div>

        <Link
          href="/"
          className="mt-6 block text-center text-sm text-gray-500 transition hover:text-cyan-400"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}