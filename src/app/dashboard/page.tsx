import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/prisma/db";
import AppHeader from "@/components/app-header";
import { Icon } from "@/components/icons";

export const instant = false;

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const userId = Number(session.user.id);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    redirect("/login");
  }

  const user = await db.orm.User
    .where({ id: userId })
    .first();

  if (!user || !user.isActive) {
    redirect("/login");
  }

  const solves = await db.orm.Solve.where({ userId }).all();

  const totalChallenges = solves.length;

  const totalScore = solves.reduce(
    (total, solve) => total + solve.pointsAwarded,
    0
  );

  return (
    <main className="min-h-screen bg-[#080d1a] px-6 py-6 text-white">
      <div className="mx-auto max-w-6xl">
        <AppHeader
          userName={session.user.name}
          isAdmin={user.role === "ADMIN"}
        />

        <section className="mb-10">
          <p className="mb-2 font-mono text-sm text-cyan-400">$ dashboard</p>

          <h1 className="text-4xl font-extrabold">
            Welcome,{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              {session.user.name || "Cyber Learner"}
            </span>
            !
          </h1>

          <p className="mt-3 text-gray-400">
            Ready to improve your cybersecurity skills?
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="flex items-start justify-between rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <div>
              <h2 className="text-lg font-bold text-cyan-400">Challenges</h2>

              <p className="mt-3 text-4xl font-extrabold">{totalChallenges}</p>

              <p className="mt-2 text-sm text-gray-400">
                Challenges completed
              </p>
            </div>

            <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
              <Icon name="flag" />
            </div>
          </div>

          <div className="flex items-start justify-between rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <div>
              <h2 className="text-lg font-bold text-cyan-400">Total Score</h2>

              <p className="mt-3 text-4xl font-extrabold">{totalScore}</p>

              <p className="mt-2 text-sm text-gray-400">Points earned</p>
            </div>

            <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
              <Icon name="trophy" />
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-gray-800 bg-[#101827] p-8">
          <h2 className="text-2xl font-bold">Start Learning</h2>

          <p className="mt-3 text-gray-400">
            Explore cybersecurity challenges and test your knowledge.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/challenges"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400"
            >
              <Icon name="flag" />
              Explore Challenges
            </Link>

            <Link
              href="/leaderboard"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500 px-6 py-3 font-bold text-cyan-400 transition hover:bg-cyan-950"
            >
              <Icon name="trophy" />
              View Leaderboard
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}