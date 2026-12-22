
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/prisma/db";

export const instant = false;

const categoryOrder = [
  "Web Security",
  "Network Security",
  "Digital Forensics",
  "Cryptography",
  "Reverse Engineering",
];

const difficultyStyles: Record<string, string> = {
  EASY: "border-green-800 bg-green-950/30 text-green-400",
  MEDIUM: "border-yellow-800 bg-yellow-950/30 text-yellow-400",
  HARD: "border-orange-800 bg-orange-950/30 text-orange-400",
  PROFESSIONAL: "border-red-800 bg-red-950/30 text-red-400",
};

const difficultyLabels: Record<string, string> = {
  EASY: "Easy",
  MEDIUM: "Medium",
  HARD: "Hard",
  PROFESSIONAL: "Professional",
};

export default async function ChallengesPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const categories = await db.orm.Category.where({}).all();

  const challenges = await db.orm.Challenge
    .where({ isActive: true })
    .all();

  const sortedCategories = [...categories].sort((a, b) => {
    const aIndex = categoryOrder.indexOf(a.name);
    const bIndex = categoryOrder.indexOf(b.name);

    return (
      (aIndex === -1 ? 999 : aIndex) -
      (bIndex === -1 ? 999 : bIndex)
    );
  });

  return (
    <main className="min-h-screen bg-[#080d1a] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="text-sm text-cyan-400 hover:underline"
            >
              ← Back to Dashboard
            </Link>

            <h1 className="mt-4 text-4xl font-extrabold">
              CyberArena Challenges
            </h1>

            <p className="mt-3 text-gray-400">
              Choose a challenge, test your skills, and earn points.
            </p>
          </div>

          <div className="rounded-xl border border-cyan-800 bg-cyan-950/30 px-5 py-3">
            <p className="text-sm text-gray-400">
              Total Challenges
            </p>

            <p className="text-2xl font-extrabold text-cyan-400">
              {challenges.length}
            </p>
          </div>
        </div>

        {sortedCategories.length === 0 ? (
          <div className="rounded-xl border border-red-900 bg-red-950/20 p-6 text-red-400">
            No categories found in the database.
          </div>
        ) : (
          <div className="space-y-12">
            {sortedCategories.map((category) => {
              const categoryChallenges = challenges
                .filter(
                  (challenge) =>
                    challenge.categoryId === category.id
                )
                .sort((a, b) => a.id - b.id);

              return (
                <section key={category.id}>
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-bold text-cyan-400">
                        {category.name}
                      </h2>

                      {category.description && (
                        <p className="mt-2 text-sm text-gray-400">
                          {category.description}
                        </p>
                      )}
                    </div>

                    <span className="rounded-full border border-gray-700 bg-[#101827] px-4 py-2 text-sm text-gray-300">
                      {categoryChallenges.length} Challenges
                    </span>
                  </div>

                  {categoryChallenges.length === 0 ? (
                    <p className="rounded-xl border border-gray-800 bg-[#101827] p-5 text-gray-500">
                      No challenges available in this category.
                    </p>
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {categoryChallenges.map((challenge) => (
                        <Link
                          key={challenge.id}
                          href={`/challenges/${challenge.slug}`}
                          className="group rounded-xl border border-gray-800 bg-[#101827] p-5 transition hover:-translate-y-1 hover:border-cyan-700 hover:bg-[#142033]"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-lg font-bold text-white transition group-hover:text-cyan-400">
                              {challenge.title}
                            </h3>

                            <span className="whitespace-nowrap text-sm font-bold text-yellow-400">
                              {challenge.points} pts
                            </span>
                          </div>

                          <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-400">
                            {challenge.description}
                          </p>

                          <div className="mt-5 flex items-center justify-between gap-2">
                            <span
                              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                                difficultyStyles[challenge.difficulty] ??
                                "border-gray-700 text-gray-400"
                              }`}
                            >
                              {difficultyLabels[challenge.difficulty] ??
                                challenge.difficulty}
                            </span>

                            <span className="text-sm text-cyan-400">
                              Solve Challenge →
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}
