import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { db } from "@/prisma/db";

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

  const [solves, competitions] = await Promise.all([
    db.orm.Solve.where({ userId }).all(),
    db.orm.Competition.all(),
  ]);

  const totalChallenges = solves.length;

  const totalScore = solves.reduce(
    (total, solve) => total + solve.pointsAwarded,
    0
  );

  const totalCompetitions = competitions.length;

  return (
    <main className="min-h-screen bg-[#080d1a] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">

        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-extrabold">
            <span className="text-cyan-400">FLAG</span>HUNTER
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/leaderboard"
              className="rounded-lg border border-cyan-700 px-4 py-2 text-cyan-400 transition hover:bg-cyan-950"
            >
              Leaderboard
            </Link>

            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
              }}
            >
              <button className="rounded-lg border border-gray-700 px-4 py-2 hover:bg-gray-800">
                Logout
              </button>
            </form>
          </div>
        </header>

        <section className="mb-10">
          <p className="mb-2 text-cyan-400">Your Dashboard</p>

          <h1 className="text-4xl font-extrabold">
            Welcome, {session.user.name || "Cyber Learner"}!
          </h1>

          <p className="mt-3 text-gray-400">
            Ready to improve your cybersecurity skills?
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <h2 className="text-lg font-bold text-cyan-400">
              Challenges
            </h2>

            <p className="mt-3 text-3xl font-extrabold">
              {totalChallenges}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Challenges completed
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <h2 className="text-lg font-bold text-cyan-400">
              Total Score
            </h2>

            <p className="mt-3 text-3xl font-extrabold">
              {totalScore}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Points earned
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <h2 className="text-lg font-bold text-cyan-400">
              Competitions
            </h2>

            <p className="mt-3 text-3xl font-extrabold">
              {totalCompetitions}
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Available competitions
            </p>
          </div>

        </section>

        <section className="mt-10 rounded-2xl border border-gray-800 bg-[#101827] p-8">
          <h2 className="text-2xl font-bold">
            Start Learning
          </h2>

          <p className="mt-3 text-gray-400">
            Explore cybersecurity challenges and test your knowledge.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/challenges"
              className="inline-block rounded-lg bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400"
            >
              Explore Challenges
            </Link>

            <Link
              href="/leaderboard"
              className="inline-block rounded-lg border border-cyan-500 px-6 py-3 font-bold text-cyan-400 transition hover:bg-cyan-950"
            >
              View Leaderboard
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}