
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#080d1a] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-extrabold">
            <span className="text-cyan-400">Cyber</span>Arena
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
            <p className="mt-3 text-3xl font-extrabold">0</p>
            <p className="mt-2 text-sm text-gray-400">
              Challenges completed
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <h2 className="text-lg font-bold text-cyan-400">
              Total Score
            </h2>
            <p className="mt-3 text-3xl font-extrabold">0</p>
            <p className="mt-2 text-sm text-gray-400">
              Points earned
            </p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-[#101827] p-6">
            <h2 className="text-lg font-bold text-cyan-400">
              Competitions
            </h2>
            <p className="mt-3 text-3xl font-extrabold">0</p>
            <p className="mt-2 text-sm text-gray-400">
              Available competitions
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-gray-800 bg-[#101827] p-8">
          <h2 className="text-2xl font-bold">Start Learning</h2>

          <p className="mt-3 text-gray-400">
            Explore cybersecurity challenges and test your knowledge.
          </p>

          <Link
            href="/challenges"
            className="mt-6 inline-block rounded-lg bg-cyan-500 px-6 py-3 font-bold text-black transition hover:bg-cyan-400"
          >
            Explore Challenges
          </Link>
        </section>
      </div>
    </main>
  );
}
