import fs from "node:fs";
import path from "node:path";
import { isAuthed } from "@/lib/session";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const file = isAuthed(request) ? "admin-template.html" : "login-template.html";
  const html = fs.readFileSync(path.join(process.cwd(), "private", file), "utf8");
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
