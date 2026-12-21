
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth, signOut } from "@/auth";

async function AuthNavigation() {
  await connection();
  const session = await auth();

  return (
    <div className="flex items-center gap-3">
      {session?.user ? (
        <>
          <span className="text-sm text-gray-300">
            Welcome, {session.user.name || session.user.email}
          </span>

          <Link
            href="/dashboard"
            className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-black transition hover:bg-cyan-400"
          >
            Dashboard
          </Link>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="rounded-lg border border-gray-600 px-4 py-2 text-white transition hover:bg-gray-800"
            >
              Logout
            </button>
          </form>
        </>
      ) : (
        <>
          <Link
            href="/login"
            className="rounded-lg border border-gray-600 px-4 py-2 text-white transition hover:bg-gray-800"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-black transition hover:bg-cyan-400"
          >
            Join Now
          </Link>
        </>
      )}
    </div>
  );
}

async function AuthHeroActions() {
  await connection();
  const session = await auth();
  const destination = session?.user ? "/dashboard" : "/register";

  return (
    <div className="mt-8 flex flex-wrap gap-4">
      <Link
        href={destination}
        className="rounded-lg bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400"
      >
        Get Started
      </Link>

      <Link
        href={destination}
        className="rounded-lg border border-gray-600 px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
      >
        Create Your Account
      </Link>
    </div>
  );
}

function HomePage() {
  return (
    <main className="min-h-screen bg-[#080d1a] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-extrabold tracking-wide">
          <span className="text-cyan-400">Cyber</span>Arena
        </Link>

        <Suspense
          fallback={
            <div className="flex gap-3">
              <div className="h-10 w-20 animate-pulse rounded-lg bg-gray-800" />
              <div className="h-10 w-24 animate-pulse rounded-lg bg-gray-800" />
            </div>
          }
        >
          <AuthNavigation />
        </Suspense>
      </nav>

      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">
        <p className="mb-5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300">
          Learn • Practice • Compete
        </p>

        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">
          Enter the World of{" "}
          <span className="text-cyan-400">CyberArena</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          Improve your cybersecurity skills, solve challenges, compete with
          others, and become a better cybersecurity learner.
        </p>

        <Suspense
          fallback={
            <div className="mt-8 flex gap-4">
              <div className="h-12 w-36 animate-pulse rounded-lg bg-gray-800" />
              <div className="h-12 w-44 animate-pulse rounded-lg bg-gray-800" />
            </div>
          }
        >
          <AuthHeroActions />
        </Suspense>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-3">
        <div className="rounded-2xl border border-gray-800 bg-[#101827] p-7">
          <h2 className="mb-3 text-xl font-bold text-cyan-400">
            Learn
          </h2>
          <p className="leading-7 text-gray-400">
            Discover cybersecurity concepts and develop your technical
            knowledge step by step.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-[#101827] p-7">
          <h2 className="mb-3 text-xl font-bold text-cyan-400">
            Practice
          </h2>
          <p className="leading-7 text-gray-400">
            Practice your skills through interactive cybersecurity challenges.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-[#101827] p-7">
          <h2 className="mb-3 text-xl font-bold text-cyan-400">
            Compete
          </h2>
          <p className="leading-7 text-gray-400">
            Take part in competitions and track your learning progress.
          </p>
        </div>
      </section>

      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 CyberArena. All rights reserved.
      </footer>
    </main>
  );
}

export default function Home() {
  return <HomePage />;
}
