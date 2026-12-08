import crypto from "node:crypto";
import { createToken, sessionCookie, SESSION_TTL_MS } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!adminPassword || !secret) {
    return Response.json(
      { ok: false, error: "Server is missing ADMIN_PASSWORD or SESSION_SECRET environment variables." },
      { status: 500 },
    );
  }

  let password = "";
  try {
    const body = await request.json();
    password = String(body?.password ?? "");
  } catch {
    /* empty body */
  }

  const a = Buffer.from(password);
  const b = Buffer.from(adminPassword);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return Response.json({ ok: false, error: "Incorrect password." }, { status: 401 });
  }

  const secure = (request.headers.get("x-forwarded-proto") ?? "").includes("https");
  return Response.json(
    { ok: true },
    { headers: { "Set-Cookie": sessionCookie(createToken(secret, SESSION_TTL_MS), secure) } },
  );
}
