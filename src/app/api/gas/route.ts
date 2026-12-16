import { NextRequest, NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/server/session";

const DEFAULT_GAS_URL =
  "https://script.google.com/macros/s/AKfycbwkcijUZyu64TO2Z_aIf3qxr3bnrlj3YNFS2kOHm1yNmU2c6_aTzLhrySrSTwM_3clH/exec";

function getGasUrl(): string {
  return process.env.GAS_WEBAPP_URL || DEFAULT_GAS_URL;
}

function getGasAdminPin(): string {
  return process.env.GAS_ADMIN_PIN || "admin1234";
}

const PUBLIC_GET_ACTIONS = new Set(["getSpData", "getPeriods"]);
const ADMIN_GET_ACTIONS = new Set(["getActivityLogs"]);

const PUBLIC_POST_ACTIONS = new Set([
  "submitSp",
  "submitUndangan",
  "submitKaderisasi",
  "submitLike",
  "submitView",
  "submitKomentar",
  "logActivity",
]);

export async function GET(req: NextRequest) {
  const action = req.nextUrl.searchParams.get("action") || "getSpData";

  if (!PUBLIC_GET_ACTIONS.has(action) && !ADMIN_GET_ACTIONS.has(action)) {
    return NextResponse.json(
      { status: "error", message: "Action GET tidak diizinkan." },
      { status: 400 }
    );
  }

  if (ADMIN_GET_ACTIONS.has(action)) {
    const session = await getSessionFromCookies();
    if (!session || (session.role !== "ADMIN_PAC" && session.role !== "SUPER_ADMIN")) {
      return NextResponse.json(
        { status: "error", message: "Akses ditolak: butuh otoritas admin PAC." },
        { status: 401 }
      );
    }
  }

  try {
    const targetUrl = `${getGasUrl()}?action=${encodeURIComponent(action)}`;
    const gasRes = await fetch(targetUrl, {
      method: "GET",
      cache: "no-store",
      redirect: "follow",
    });

    if (!gasRes.ok) {
      return NextResponse.json(
        { status: "error", message: `GAS HTTP error: ${gasRes.status}` },
        { status: 502 }
      );
    }

    const data = await gasRes.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("GAS GET proxy error:", error);
    return NextResponse.json(
      { status: "error", message: "Gagal menghubungi backend Google Apps Script." },
      { status: 502 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = String(body?.action || "");

    if (!action) {
      return NextResponse.json(
        { status: "error", message: "Action wajib disertakan." },
        { status: 400 }
      );
    }

    const isAdminAction = action.startsWith("admin");
    if (!isAdminAction && !PUBLIC_POST_ACTIONS.has(action)) {
      return NextResponse.json(
        { status: "error", message: "Action POST tidak dikenal." },
        { status: 400 }
      );
    }

    const payload: Record<string, unknown> = { ...body };

    if (isAdminAction) {
      const session = await getSessionFromCookies();
      if (!session) {
        return NextResponse.json(
          { status: "error", message: "Sesi berakhir. Silakan login kembali." },
          { status: 401 }
        );
      }
      if (session.role !== "ADMIN_PAC" && session.role !== "SUPER_ADMIN") {
        return NextResponse.json(
          { status: "error", message: "Anda tidak memiliki izin untuk aksi administrator ini." },
          { status: 403 }
        );
      }
      // Suntikkan PIN di sisi server agar tidak pernah terekspos ke browser
      payload.adminPin = getGasAdminPin();
    }

    const gasRes = await fetch(getGasUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });

    const rawText = await gasRes.text();
    let parsed: { status?: string; message?: string; [key: string]: unknown };
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { status: gasRes.ok ? "success" : "error", message: rawText || "Respons tidak dikenal dari GAS." };
    }

    if (!gasRes.ok || parsed.status === "error") {
      return NextResponse.json(
        { status: "error", message: parsed.message || "Operasi gagal di Google Apps Script." },
        { status: gasRes.ok ? 400 : 502 }
      );
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("GAS POST proxy error:", error);
    return NextResponse.json(
      { status: "error", message: "Terjadi kesalahan saat menghubungi server." },
      { status: 500 }
    );
  }
}
