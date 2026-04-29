import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  // Stub endpoint: w dev logujemy, docelowo podłączasz np. wysyłkę maili/CRM.
  console.log("[api/contact] payload:", body);

  return NextResponse.json({ ok: true });
}

