
import { NextResponse } from "next/server";
import {
  createHash,
  timingSafeEqual,
} from "node:crypto";

import { auth } from "@/auth";
import { db } from "@/prisma/db";
import { rateLimit } from "@/lib/rate-limit";

// Maximum 5 submissions per user every 60 seconds.
const submitLimiter = rateLimit({
  interval: 60_000,
  uniqueTokenPerInterval: 500,
});

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Please sign in first." },
        { status: 401 }
      );
    }

    const userId = Number(session.user.id);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { error: "Invalid user session." },
        { status: 401 }
      );
    }

    const rateLimitResult = submitLimiter.check(
      5,
      `submit:${userId}`
    );

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: "Too many attempts. Please wait one minute and try again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": "60",
          },
        }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    if (
      typeof body !== "object" ||
      body === null ||
      !("slug" in body) ||
      !("answer" in body) ||
      typeof body.slug !== "string" ||
      typeof body.answer !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid request data." },
        { status: 400 }
      );
    }

    const slug = body.slug.trim();
    const answer = body.answer.trim();

    if (
      !slug ||
      slug.length > 150 ||
      !answer ||
      answer.length > 200
    ) {
      return NextResponse.json(
        { error: "Invalid answer or challenge identifier." },
        { status: 400 }
      );
    }

    const challenge = await db.orm.Challenge
      .where({ slug, isActive: true })
      .first();

    if (!challenge || !challenge.flagHash) {
      return NextResponse.json(
        { error: "Challenge not found." },
        { status: 404 }
      );
    }

    if (!/^[a-fA-F0-9]{64}$/.test(challenge.flagHash)) {
      console.error(
        "Invalid flag hash for challenge:",
        challenge.id
      );

      return NextResponse.json(
        { error: "Challenge configuration error." },
        { status: 500 }
      );
    }

    const submittedHash = createHash("sha256")
      .update(answer, "utf8")
      .digest();

    const storedHash = Buffer.from(
      challenge.flagHash,
      "hex"
    );

    if (!timingSafeEqual(submittedHash, storedHash)) {
      return NextResponse.json({
        correct: false,
        message: "Incorrect answer. Try again.",
      });
    }

    const existingSolve = await db.orm.Solve
      .where({ userId, challengeId: challenge.id })
      .first();

    if (existingSolve) {
      return NextResponse.json({
        correct: true,
        alreadySolved: true,
        points: existingSolve.pointsAwarded,
        message: "You have already completed this challenge.",
      });
    }

    const challengeHints = await db.orm.Hint
      .where({ challengeId: challenge.id })
      .all();

    const hintIds = challengeHints.map(
      (hint) => hint.id
    );

    let totalPenalty = 0;

    if (hintIds.length > 0) {
      const userUnlocks = await db.orm.HintUnlock
        .where({ userId })
        .all();

      const challengeHintIds = new Set(hintIds);

      totalPenalty = userUnlocks
        .filter((unlock) =>
          challengeHintIds.has(unlock.hintId)
        )
        .reduce(
          (total, unlock) => total + unlock.penalty,
          0
        );
    }

    const pointsAwarded = Math.max(
      0,
      challenge.points - totalPenalty
    );

    try {
      await db.orm.Solve.create({
        userId,
        challengeId: challenge.id,
        pointsAwarded,
      });
    } catch (createError) {
      const concurrentSolve = await db.orm.Solve
        .where({ userId, challengeId: challenge.id })
        .first();

      if (concurrentSolve) {
        return NextResponse.json({
          correct: true,
          alreadySolved: true,
          points: concurrentSolve.pointsAwarded,
          message: "You have already completed this challenge.",
        });
      }

      throw createError;
    }

    return NextResponse.json({
      correct: true,
      alreadySolved: false,
      points: pointsAwarded,
      message: "Correct answer! Your solve has been recorded.",
    });
  } catch (error) {
    console.error("Challenge submission error:", error);

    return NextResponse.json(
      {
        error: "An error occurred while processing your answer.",
      },
      { status: 500 }
    );
  }
}
