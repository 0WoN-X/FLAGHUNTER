
import Link from "next/link";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { db } from "@/prisma/db";

export const instant = false;

export default async function LeaderboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const currentUserId = Number(session.user.id);

  const [users, solves] = await Promise.all([
    db.orm.User.all(),
    db.orm.Solve.all(),
  ]);

  // Calculate points and solved challenges for each user.
  const leaderboard = users
    .map((user) => {
      const userSolves = solves.filter(
        (solve) => solve.userId === user.id
      );

      const totalPoints = userSolves.reduce(
        (total, solve) => total + solve.pointsAwarded,
        0
      );

      return {
        id: user.id,
        username: user.username || user.name || "Cyber Learner",
        points: totalPoints,
        solved: userSolves.length,
      };
    })
    .filter((user) => user.solved > 0)
    .sort((a, b) => {
      if (b.points !== a.points) {
        return b.points - a.points;
      }

      return b.solved - a.solved;
    });

  const topPlayers = leaderboard.slice(0, 10);

  const currentPlayerIndex = leaderboard.findIndex(
    (player) => player.id === currentUserId
  );

  const currentPlayer =
    currentPlayerIndex >= 0
      ? leaderboard[currentPlayerIndex]
      : null;

  return (
    <main className="min-h-screen bg-[#080d1a] px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl">

        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="text-cyan-400 hover:underline"
            >
              ← Back to Dashboard
            </Link>

            <h1 className="mt-6 text-4xl font-extrabold">
              <span className="text-cyan-400">FLAG</span>HUNTER
              <span className="block text-2xl text-gray-300">
                Leaderboard
              </span>
            </h1>

            <p className="mt-3 text-gray-400">
              Compete, solve challenges and climb the rankings.
            </p>
          </div>

          <Link
            href="/profile"
            className="rounded-lg border border-cyan-700 px-5 py-3 text-cyan-400 transition hover:bg-cyan-950"
          >
            My Profile
          </Link>
        </header>

        {/* Current player */}
        {currentPlayer ? (
          <section className="mb-8 rounded-2xl border border-cyan-500/30 bg-[#101827] p-6">
            <p className="text-sm text-cyan-400">
              YOUR CURRENT RANK
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">
                  #{currentPlayerIndex + 1}{" "}
                  {currentPlayer.username}
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  {currentPlayer.solved} challenges solved
                </p>
              </div>

              <p className="text-3xl font-extrabold text-yellow-400">
                {currentPlayer.points} pts
              </p>
            </div>
          </section>
        ) : (
          <section className="mb-8 rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <h2 className="text-xl font-bold">
              Welcome to the leaderboard!
            </h2>

            <p className="mt-2 text-gray-400">
              Solve your first challenge to appear in the rankings.
            </p>
          </section>
        )}

        {/* Leaderboard table */}
        <section className="overflow-hidden rounded-2xl border border-gray-800 bg-[#101827]">

          <div className="border-b border-gray-800 p-6">
            <h2 className="text-xl font-bold text-cyan-400">
              Top 10 Players
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Rankings are calculated using earned challenge points.
            </p>
          </div>

          {topPlayers.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-gray-400">
                No challenges have been solved yet.
              </p>

              <Link
                href="/challenges"
                className="mt-5 inline-block rounded-lg bg-cyan-500 px-5 py-3 font-bold text-black hover:bg-cyan-400"
              >
                Start Solving
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#0b1220] text-gray-400">
                  <tr>
                    <th className="px-5 py-4">Rank</th>
                    <th className="px-5 py-4">Player</th>
                    <th className="px-5 py-4 text-center">
                      Solved
                    </th>
                    <th className="px-5 py-4 text-right">
                      Points
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {topPlayers.map((player, index) => {
                    const isCurrentPlayer =
                      player.id === currentUserId;

                    return (
                      <tr
                        key={player.id}
                        className={`border-t border-gray-800 transition hover:bg-white/5 ${
                          isCurrentPlayer
                            ? "bg-cyan-950/40"
                            : ""
                        }`}
                      >
                        <td className="px-5 py-5 font-bold">
                          {index === 0
                            ? "🥇 #1"
                            : index === 1
                              ? "🥈 #2"
                              : index === 2
                                ? "🥉 #3"
                                : `#${index + 1}`}
                        </td>

                        <td className="px-5 py-5 font-semibold">
                          {player.username}

                          {isCurrentPlayer && (
                            <span className="ml-2 text-xs text-cyan-400">
                              You
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-5 text-center text-gray-300">
                          {player.solved}
                        </td>

                        <td className="px-5 py-5 text-right font-bold text-yellow-400">
                          {player.points}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="mt-8 text-center">
          <Link
            href="/challenges"
            className="inline-block rounded-lg bg-cyan-500 px-7 py-3 font-bold text-black transition hover:bg-cyan-400"
          >
            Explore Challenges
          </Link>
        </div>

      </div>
    </main>
  );
}
