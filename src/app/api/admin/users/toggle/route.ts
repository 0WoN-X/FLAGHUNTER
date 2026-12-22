
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db, sql } from "@/prisma/db";

export async function PATCH(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const admin = await db.orm.User
      .whereUnique({ id: Number(session.user.id) })
      .first();

    if (!admin || admin.role !== "ADMIN" || !admin.isActive) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const body = await request.json();

    const userId = Number(body.userId);
    const isActive = body.isActive;

    if (
      !Number.isSafeInteger(userId) ||
      userId <= 0 ||
      typeof isActive !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Invalid input" },
        { status: 400 }
      );
    }

    if (userId === admin.id && !isActive) {
      return NextResponse.json(
        { error: "You cannot deactivate your own account" },
        { status: 400 }
      );
    }

    const target = await db.orm.User
      .whereUnique({ id: userId })
      .first();

    if (!target) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    await sql.execute(
      "UPDATE User SET isActive = ? WHERE id = ?",
      [isActive, userId]
    );

    return NextResponse.json({
      success: true,
      userId,
      isActive,
    });
  } catch (error) {
    console.error("User toggle error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

