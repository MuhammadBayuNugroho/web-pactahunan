import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/server/session";

export async function GET() {
  const activeContext = await getSessionFromCookies();
  if (!activeContext) {
    return NextResponse.json({ authenticated: false, activeContext: null });
  }
  return NextResponse.json({ authenticated: true, activeContext });
}
