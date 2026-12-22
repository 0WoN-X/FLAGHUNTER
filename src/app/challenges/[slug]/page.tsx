
import { auth } from "@/auth";
import { db } from "@/prisma/db";
import { redirect, notFound } from "next/navigation";

import SubmissionForm from "./submission-form";
import HintsPanel from "./hints-panel";

export const instant = false;

type ChallengePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ChallengePage({
  params,
}: ChallengePageProps) {
  // Check authentication
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  // Get challenge slug
  const { slug } = await params;

  // Fetch challenge
  const challenge = await db.orm.Challenge
    .whereUnique({ slug })
    .first();

  if (!challenge || !challenge.isActive) {
    notFound();
  }

  // Fetch category
  const category = await db.orm.Category
    .whereUnique({ id: challenge.categoryId })
    .first();

  // Every challenge has its own PDF
  const pdfUrl = `/challenges/${slug}.pdf`;

  return (
    <main className="min-h-screen bg-[#080b14] px-4 py-10 text-white">
      <div className="mx-auto max-w-4xl">

        {/* Back navigation */}
        <a
          href="/challenges"
          className="mb-8 inline-flex items-center gap-2 text-sm text-cyan-400 transition hover:text-cyan-300"
        >
          ← Back to Challenges
        </a>

        {/* Challenge information */}
        <section className="rounded-2xl border border-cyan-500/20 bg-[#101827] p-6 shadow-xl sm:p-8">

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              {category?.name ?? "General"}
            </span>

            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-300">
              {challenge.difficulty}
            </span>

            <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-semibold text-yellow-300">
              {challenge.points} Points
            </span>
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {challenge.title}
          </h1>

          <p className="whitespace-pre-line leading-8 text-gray-300">
            {challenge.description}
          </p>

          {/* Challenge PDF */}
          <div className="mt-8 rounded-xl border border-cyan-500/20 bg-[#0b1220] p-5">
            <h2 className="mb-2 text-lg font-semibold text-cyan-300">
              Challenge Evidence
            </h2>

            <p className="mb-4 text-sm leading-6 text-gray-400">
              Download and review the evidence document to complete
              this challenge.
            </p>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-black transition hover:bg-cyan-400"
            >
              Download Challenge PDF
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          {/* Flag submission */}
          <div className="mt-8 border-t border-white/10 pt-8">
            <h2 className="mb-4 text-xl font-bold">
              Submit Your Flag
            </h2>

            <SubmissionForm slug={slug} />
          </div>

          {/* Hints */}
          <div className="mt-8 border-t border-white/10 pt-8">
            <h2 className="mb-4 text-xl font-bold">
              Hints
            </h2>

            <HintsPanel slug={slug} />
          </div>

        </section>
      </div>
    </main>
  );
}
