import { NextResponse } from "next/server";
import { db } from "@/lib/db";

/**
 * Keepalive endpoint. A Vercel Cron calls it every 3 days so the free
 * Supabase project never sees 7 days without database activity (it pauses
 * itself after that). One tiny read, no data returned. No secret is needed.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function GET() {
  const startedAt = Date.now();
  try {
    await db.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, reason: "keepalive", timestamp: new Date().toISOString(), durationMs: Date.now() - startedAt });
  } catch {
    return NextResponse.json({ ok: false, error: "Keepalive failed", durationMs: Date.now() - startedAt }, { status: 502 });
  }
}
