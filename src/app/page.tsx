import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth, signOut } from "@/auth";
import Logo from "@/components/logo";
import Globe from "@/components/globe";

const SITE_NAME = "FlagHunter";

const categories = [
  "Web Security",
  "Network Security",
  "Digital Forensics",
  "Cryptography",
  "Reverse Engineering",
];

const icons = {
  home: "M3 11l9-8 9 8 M5 10v10h14V10 M10 20v-6h4v6",
  flag: "M5 21V4 M5 4h11l-2 4 2 4H5",
  trophy:
    "M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0V4z M17 5h3v2a3 3 0 0 1-3 3 M7 5H4v2a3 3 0 0 0 3 3",
  user: "M20 21a8 8 0 0 0-16 0 M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  userPlus:
    "M16 21a7 7 0 0 0-14 0 M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M19 8v6 M16 11h6",
  login: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4 M10 17l5-5-5-5 M15 12H3",
  dashboard: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
};

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function NavIcons() {
  const links = [
    { href: "/", label: "Home", icon: "home" as const },
    { href: "/challenges", label: "Challenges", icon: "flag" as const },
    { href: "/leaderboard", label: "Leaderboard", icon: "trophy" as const },
    { href: "/profile", label: "Profile", icon: "user" as const },
  ];

  return (
    <div className="flex items-center gap-1">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          title={link.label}
          aria-label={link.label}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
        >
          <Icon name={link.icon} />
          <span className="hidden text-sm font-medium lg:inline">
            {link.label}
          </span>
        </Link>
      ))}
    </div>
  );
}

async function AuthNavigation() {
  await connection();
  const session = await auth();

  return (
    <div className="flex items-center gap-2">
      {session?.user ? (
        <>
          <span className="hidden text-sm text-gray-300 xl:inline">
            Welcome, {session.user.name || session.user.email}
          </span>

          <Link
            href="/dashboard"
            aria-label="Dashboard"
            className="flex items-center gap-2 rounded-lg bg-cyan-500 px-3 py-2 font-semibold text-black transition hover:bg-cyan-400 sm:px-4"
          >
            <Icon name="dashboard" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              aria-label="Logout"
              className="flex items-center gap-2 rounded-lg border border-gray-600 px-3 py-2 text-white transition hover:bg-gray-800 sm:px-4"
            >
              <Icon name="logout" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </form>
        </>
      ) : (
        <>
          <Link
            href="/login"
            aria-label="Login"
            className="flex items-center gap-2 rounded-lg border border-gray-600 px-3 py-2 text-white transition hover:bg-gray-800 sm:px-4"
          >
            <Icon name="login" />
            <span className="hidden sm:inline">Login</span>
          </Link>

          <Link
            href="/register"
            aria-label="Join Now"
            className="flex items-center gap-2 rounded-lg bg-cyan-500 px-3 py-2 font-semibold text-black transition hover:bg-cyan-400 sm:px-4"
          >
            <Icon name="userPlus" />
            <span className="hidden sm:inline">Join Now</span>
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
    <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
      <Link
        href={destination}
        className="rounded-lg bg-cyan-500 px-7 py-3 font-bold text-black transition hover:bg-cyan-400"
      >
        Get Started
      </Link>

      <Link
        href={destination}
        className="rounded-lg border border-gray-600 px-7 py-3 font-semibold text-white transition hover:bg-gray-800"
      >
        Create Your Account
      </Link>
    </div>
  );
}

function HomePage() {
  return (
    <main className="min-h-screen bg-[#080d1a] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-6 py-5">
        <Link href="/" className="flex items-center gap-3">
          <Logo variant="icon" size={40} priority />
          <span className="hidden text-xl font-extrabold tracking-wide sm:inline">
            {SITE_NAME}
          </span>
        </Link>

        <NavIcons />

        <Suspense
          fallback={
            <div className="flex gap-2">
              <div className="h-10 w-12 animate-pulse rounded-lg bg-gray-800" />
              <div className="h-10 w-12 animate-pulse rounded-lg bg-gray-800" />
            </div>
          }
        >
          <AuthNavigation />
        </Suspense>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-6 lg:grid-cols-2">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 scale-125 rounded-full bg-cyan-500/20 blur-3xl"
            />
            <Logo variant="full" size={260} priority />
          </div>

          <p className="mb-6 mt-8 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300">
            Learn • Practice • Compete
          </p>

          <h1 className="max-w-xl text-4xl font-extrabold leading-tight md:text-5xl">
            Hunt flags. Build{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              real security skills
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
            Improve your cybersecurity skills, solve challenges, compete with
            others, and become a better cybersecurity learner.
          </p>

          <Suspense
            fallback={
              <div className="mt-10 flex gap-4">
                <div className="h-12 w-36 animate-pulse rounded-lg bg-gray-800" />
                <div className="h-12 w-44 animate-pulse rounded-lg bg-gray-800" />
              </div>
            }
          >
            <AuthHeroActions />
          </Suspense>
        </div>

        <div className="mx-auto w-full max-w-[540px]">
          <Globe />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <p className="mb-5 text-center text-sm uppercase tracking-[0.3em] text-gray-500">
          Five categories to master
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((name) => (
            <span
              key={name}
              className="rounded-full border border-cyan-500/20 bg-[#101827] px-5 py-2 font-mono text-sm text-cyan-300"
            >
              {name}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-3">
        <div className="rounded-2xl border border-gray-800 bg-[#101827] p-7">
          <p className="mb-4 font-mono text-sm text-cyan-500">01</p>
          <h2 className="mb-3 text-xl font-bold text-cyan-400">Learn</h2>
          <p className="leading-7 text-gray-400">
            Discover cybersecurity concepts and develop your technical
            knowledge step by step.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-[#101827] p-7">
          <p className="mb-4 font-mono text-sm text-cyan-500">02</p>
          <h2 className="mb-3 text-xl font-bold text-cyan-400">Practice</h2>
          <p className="leading-7 text-gray-400">
            Practice your skills through interactive cybersecurity challenges.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-800 bg-[#101827] p-7">
          <p className="mb-4 font-mono text-sm text-cyan-500">03</p>
          <h2 className="mb-3 text-xl font-bold text-cyan-400">HACK</h2>
          <p className="leading-7 text-gray-400">
            !!!!!!!
          </p>
        </div>
      </section>

      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 {SITE_NAME}. 
        All rights reserved.
      </footer>
    </main>
  );
}

export default function Home() {
  return <HomePage />;
}