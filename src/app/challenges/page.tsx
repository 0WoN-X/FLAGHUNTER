
import Link from "next/link";

const challenges = [
  {
    id: 1,
    title: "Web Security Basics",
    category: "Web Security",
    difficulty: "Beginner",
    points: 100,
  },
  {
    id: 2,
    title: "Linux Fundamentals",
    category: "Linux",
    difficulty: "Beginner",
    points: 150,
  },
  {
    id: 3,
    title: "Cryptography Basics",
    category: "Cryptography",
    difficulty: "Intermediate",
    points: 200,
  },
];

export default function ChallengesPage() {
  return (
    <main className="min-h-screen bg-[#080d1a] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link href="/dashboard" className="text-cyan-400 hover:underline">
          ← Back to Dashboard
        </Link>

        <h1 className="mt-8 text-4xl font-extrabold">
          Cybersecurity Challenges
        </h1>

        <p className="mt-3 text-gray-400">
          Learn, practice, and improve your cybersecurity knowledge.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {challenges.map((challenge) => (
            <div
              key={challenge.id}
              className="rounded-2xl border border-gray-800 bg-[#101827] p-6"
            >
              <p className="text-sm text-cyan-400">
                {challenge.category}
              </p>

              <h2 className="mt-3 text-xl font-bold">
                {challenge.title}
              </h2>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-gray-400">
                  {challenge.difficulty}
                </span>

                <span className="font-bold text-yellow-400">
                  {challenge.points} points
                </span>
              </div>

              <button
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-lg bg-gray-700 px-4 py-3 font-semibold text-gray-300"
              >
                Coming Soon
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
