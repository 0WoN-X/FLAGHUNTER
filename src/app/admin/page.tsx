
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/prisma/db";
import ChallengeToggle from "./challenge-toggle";
import UserToggle from "./user-toggle";

export const instant = false;

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const userId = Number(session.user.id);

  const user = await db.orm.User
    .where({ id: userId })
    .first();

  if (!user || user.role !== "ADMIN" || !user.isActive) {
    redirect("/dashboard");
  }

  const [users, challenges, solves] = await Promise.all([
    db.orm.User.all(),
    db.orm.Challenge.all(),
    db.orm.Solve.all(),
  ]);

  const activeChallenges = challenges.filter(
    (challenge) => challenge.isActive
  ).length;

  const activeUsers = users.filter(
    (platformUser) => platformUser.isActive
  ).length;

  const userStats = users
    .map((platformUser) => {
      const userSolves = solves.filter(
        (solve) => solve.userId === platformUser.id
      );

      const points = userSolves.reduce(
        (total, solve) => total + solve.pointsAwarded,
        0
      );

      return {
        id: platformUser.id,
        username:
          platformUser.username ||
          platformUser.name ||
          "Cyber Learner",
        role: platformUser.role,
        isActive: platformUser.isActive,
        solved: userSolves.length,
        points,
      };
    })
    .sort((a, b) => b.points - a.points);

  return (
    <main className="min-h-screen bg-[#080d1a] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/dashboard"
            className="text-cyan-400 hover:underline"
          >
            ← Back to Dashboard
          </Link>

          <span className="rounded-full border border-red-800 bg-red-950/40 px-4 py-2 text-sm font-bold text-red-400">
            Administrator
          </span>
        </header>

        <section className="mb-10 mt-10">
          <h1 className="text-4xl font-extrabold">
            <span className="text-cyan-400">FLAG</span>HUNTER Admin Panel
          </h1>

          <p className="mt-3 text-gray-400">
            Manage and monitor the FLAGHUNTER platform.
          </p>
        </section>

        {/* Platform Statistics */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <p className="text-sm text-gray-400">Total Users</p>
            <p className="mt-3 text-3xl font-extrabold text-cyan-400">
              {users.length}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              {activeUsers} active
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <p className="text-sm text-gray-400">Total Challenges</p>
            <p className="mt-3 text-3xl font-extrabold text-yellow-400">
              {challenges.length}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              {activeChallenges} active
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <p className="text-sm text-gray-400">Total Solves</p>
            <p className="mt-3 text-3xl font-extrabold text-green-400">
              {solves.length}
            </p>
          </div>

        </section>

        {/* User Management */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-gray-800 bg-[#101827]">

          <div className="border-b border-gray-800 p-6">
            <h2 className="text-xl font-bold text-cyan-400">
              User Management
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Manage accounts, roles and user performance.
            </p>
          </div>

          {userStats.length === 0 ? (
            <p className="p-6 text-gray-400">
              No users found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#080d1a] text-gray-400">
                  <tr>
                    <th className="px-5 py-4">User</th>
                    <th className="px-5 py-4">Role</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-center">Solved</th>
                    <th className="px-5 py-4 text-right">Points</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {userStats.map((platformUser) => (
                    <tr
                      key={platformUser.id}
                      className="border-t border-gray-800"
                    >
                      <td className="px-5 py-4 font-semibold">
                        {platformUser.username}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={
                            platformUser.role === "ADMIN"
                              ? "text-red-400"
                              : "text-gray-400"
                          }
                        >
                          {platformUser.role}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {platformUser.isActive ? (
                          <span className="text-green-400">
                            Active
                          </span>
                        ) : (
                          <span className="text-red-400">
                            Inactive
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4 text-center text-gray-300">
                        {platformUser.solved}
                      </td>

                      <td className="px-5 py-4 text-right font-bold text-yellow-400">
                        {platformUser.points}
                      </td>

                      <td className="px-5 py-4">
                        <UserToggle
                          userId={platformUser.id}
                          initialActive={platformUser.isActive}
                          isSelf={platformUser.id === userId}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Challenge Management */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-gray-800 bg-[#101827]">

          <div className="border-b border-gray-800 p-6">
            <h2 className="text-xl font-bold text-cyan-400">
              Challenge Management
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Overview of all platform challenges.
            </p>
          </div>

          {challenges.length === 0 ? (
            <p className="p-6 text-gray-400">
              No challenges found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#080d1a] text-gray-400">
                  <tr>
                    <th className="px-5 py-4">Title</th>
                    <th className="px-5 py-4">Difficulty</th>
                    <th className="px-5 py-4">Points</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {challenges.map((challenge) => (
                    <tr
                      key={challenge.id}
                      className="border-t border-gray-800"
                    >
                      <td className="px-5 py-4 font-semibold">
                        {challenge.title}
                      </td>

                      <td className="px-5 py-4 text-gray-300">
                        {challenge.difficulty}
                      </td>

                      <td className="px-5 py-4 text-yellow-400">
                        {challenge.points}
                      </td>

                      <td className="px-5 py-4">
                        {challenge.isActive ? (
                          <span className="text-green-400">
                            Active
                          </span>
                        ) : (
                          <span className="text-gray-500">
                            Inactive
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <ChallengeToggle
                          challengeId={challenge.id}
                          initialActive={challenge.isActive}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}
