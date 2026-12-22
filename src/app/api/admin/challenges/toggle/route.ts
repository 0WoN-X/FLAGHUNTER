
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db, sql } from "@/prisma/db";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = Number(session.user.id);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { error: "Invalid user" },
        { status: 401 }
      );
    }

    const user = await db.orm.User
      .where({ id: userId })
      .first();

    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("challengeId" in body) ||
      !("isActive" in body)
    ) {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      );
    }

    const { challengeId, isActive } = body as {
      challengeId: unknown;
      isActive: unknown;
    };

    if (
      typeof challengeId !== "number" ||
      !Number.isSafeInteger(challengeId) ||
      challengeId <= 0 ||
      typeof isActive !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Invalid challenge data" },
        { status: 400 }
      );
    }

    const [result] = await sql.execute(
      "UPDATE Challenge SET isActive = ? WHERE id = ?",
      [isActive, challengeId]
    );

    const affectedRows = (result as { affectedRows: number }).affectedRows;

    if (affectedRows === 0) {
      const [rows] = await sql.execute(
        "SELECT id FROM Challenge WHERE id = ?",
        [challengeId]
      );

      if ((rows as unknown[]).length === 0) {
        return NextResponse.json(
          { error: "Challenge not found" },
          { status: 404 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      challengeId,
      isActive,
    });
  } catch (error) {
    console.error("Admin challenge toggle error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
