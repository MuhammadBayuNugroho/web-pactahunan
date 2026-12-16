import { NextRequest, NextResponse } from "next/server";
import { authenticateAdmin } from "@/lib/server/auth";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/server/session";
import { RoleId } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { role, unitId, periodId, password } = body as {
      role?: RoleId;
      unitId?: string;
      periodId?: string;
      password?: string;
    };

    if (!role || !unitId || !periodId || !password) {
      return NextResponse.json(
        { success: false, message: "Parameter login tidak lengkap." },
        { status: 400 }
      );
    }

    const result = await authenticateAdmin({ role, unitId, periodId, password });
    if (!result.success || !result.activeContext) {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 401 }
      );
    }

    const token = createSessionToken(result.activeContext);
    const response = NextResponse.json({
      success: true,
      message: result.message,
      activeContext: result.activeContext,
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 hari
    });

    return response;
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan saat memproses login." },
      { status: 500 }
    );
  }
}
