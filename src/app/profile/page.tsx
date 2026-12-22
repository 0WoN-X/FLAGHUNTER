
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/prisma/db";

export const instant = false;

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const userId = Number(session.user.id);

  const user = await db.orm.User
    .where({ id: userId })
    .first();

  if (!user) {
    redirect("/login");
  }

  const [solves, unlocks] = await Promise.all([
    db.orm.Solve.where({ userId }).all(),
    db.orm.HintUnlock.where({ userId }).all(),
  ]);

  const totalPoints = solves.reduce(
    (total, solve) => total + solve.pointsAwarded,
    0
  );

  return (
    <main className="min-h-screen bg-[#080d1a] px-6 py-10 text-white">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard"
          className="text-cyan-400 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <header className="mt-8 rounded-2xl border border-gray-800 bg-[#101827] p-8">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cyan-950 text-3xl font-extrabold text-cyan-400">
              {(user.username || user.name || "P")
                .charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <h1 className="text-3xl font-extrabold">
                {user.username || user.name || "Cyber Learner"}
              </h1>
              <p className="mt-2 text-gray-400">
                {user.email}
              </p>
              <p className="mt-2 text-sm text-cyan-400">
                {user.role}
              </p>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <p className="text-sm text-gray-400">Total Points</p>
            <p className="mt-3 text-3xl font-extrabold text-yellow-400">
              {totalPoints}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <p className="text-sm text-gray-400">Challenges Solved</p>
            <p className="mt-3 text-3xl font-extrabold text-cyan-400">
              {solves.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <p className="text-sm text-gray-400">Hints Unlocked</p>
            <p className="mt-3 text-3xl font-extrabold text-purple-400">
              {unlocks.length}
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-800 bg-[#101827] p-6">
          <h2 className="text-xl font-bold text-cyan-400">
            Account Information
          </h2>

          <div className="mt-5 space-y-4 text-sm">
            <div className="flex flex-wrap justify-between gap-2 border-b border-gray-800 pb-3">
              <span className="text-gray-400">Username</span>
              <span>{user.username || "Not set"}</span>
            </div>

            <div className="flex flex-wrap justify-between gap-2 border-b border-gray-800 pb-3">
              <span className="text-gray-400">Email</span>
              <span>{user.email}</span>
            </div>

            <div className="flex flex-wrap justify-between gap-2 border-b border-gray-800 pb-3">
              <span className="text-gray-400">Account Role</span>
              <span>{user.role}</span>
            </div>

            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-gray-400">Joined</span>
              <span>
                {new Date(user.createdAt).toLocaleDateString("en-US")}
              </span>
            </div>
          </div>
        </section>

        <div className="mt-8">
          <Link
            href="/challenges"
            className="inline-block rounded-lg bg-cyan-600 px-6 py-3 font-bold transition hover:bg-cyan-500"
          >
            Explore Challenges
          </Link>
        </div>
      </div>
    </main>
  );
}
