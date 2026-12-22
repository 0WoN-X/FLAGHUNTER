
import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { db } from "@/prisma/db";
import { rateLimit } from "@/lib/rate-limit";

// Maximum 5 hint requests per user every 60 seconds.
const hintLimiter = rateLimit({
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

    // Rate limiting: 5 requests per minute per user.
    const rateLimitResult = hintLimiter.check(
      5,
      `hint:${userId}`
    );

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          error: "Too many requests. Please wait one minute and try again.",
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
      !("position" in body) ||
      typeof body.slug !== "string" ||
      typeof body.position !== "number" ||
      !Number.isInteger(body.position) ||
      body.position < 1 ||
      body.position > 2
    ) {
      return NextResponse.json(
        { error: "Invalid request data." },
        { status: 400 }
      );
    }

    const slug = body.slug.trim();

    if (!slug || slug.length > 150) {
      return NextResponse.json(
        { error: "Invalid challenge identifier." },
        { status: 400 }
      );
    }

    const challenge = await db.orm.Challenge
      .where({ slug, isActive: true })
      .first();

    if (!challenge) {
      return NextResponse.json(
        { error: "Challenge not found." },
        { status: 404 }
      );
    }

    const existingSolve = await db.orm.Solve
      .where({ userId, challengeId: challenge.id })
      .first();

    if (existingSolve) {
      return NextResponse.json(
        { error: "You have already solved this challenge." },
        { status: 400 }
      );
    }

    const hint = await db.orm.Hint
      .where({
        challengeId: challenge.id,
        position: body.position,
      })
      .first();

    if (!hint) {
      return NextResponse.json(
        { error: "Hint not found." },
        { status: 404 }
      );
    }

    const existingUnlock = await db.orm.HintUnlock
      .where({ userId, hintId: hint.id })
      .first();

    if (existingUnlock) {
      return NextResponse.json({
        hint: hint.text,
        penalty: existingUnlock.penalty,
        alreadyUnlocked: true,
      });
    }

    if (body.position === 2) {
      const firstHint = await db.orm.Hint
        .where({
          challengeId: challenge.id,
          position: 1,
        })
        .first();

      if (!firstHint) {
        return NextResponse.json(
          { error: "The first hint is unavailable." },
          { status: 404 }
        );
      }

      const firstUnlock = await db.orm.HintUnlock
        .where({
          userId,
          hintId: firstHint.id,
        })
        .first();

      if (!firstUnlock) {
        return NextResponse.json(
          { error: "You must unlock Hint 1 before Hint 2." },
          { status: 400 }
        );
      }
    }

    const penalty = Math.floor(
      challenge.points * (body.position === 1 ? 0.1 : 0.2)
    );

    await db.orm.HintUnlock.create({
      userId,
      hintId: hint.id,
      penalty,
    });

    return NextResponse.json({
      hint: hint.text,
      penalty,
      alreadyUnlocked: false,
    });
  } catch (error) {
    console.error("Hint unlock error:", error);

    return NextResponse.json(
      {
        error: "An error occurred while unlocking the hint.",
      },
      { status: 500 }
    );
  }
}
    