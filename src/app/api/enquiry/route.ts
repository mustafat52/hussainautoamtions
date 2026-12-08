import { validateEnquiry } from "@/lib/enquiry";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

// Best-effort, per-instance rate limit (5 submissions / 10 min / IP).
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this. Pretend success so bots move on.
  if (typeof body.website === "string" && body.website.trim() !== "") return Response.json({ ok: true });

  const { values, errors } = validateEnquiry(body);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL || SITE.email;
  const from = process.env.ENQUIRY_FROM_EMAIL; // e.g. "Hussaini Automations <enquiries@yourdomain.com>"
  if (!apiKey || !from) {
    console.error("Enquiry received but RESEND_API_KEY / ENQUIRY_FROM_EMAIL are not configured.");
    return Response.json(
      { ok: false, error: "We couldn't send your enquiry right now. Please message us on WhatsApp or email instead." },
      { status: 503 },
    );
  }

  const rows: [string, string][] = [
    ["Name", values.name],
    ["Business", values.business],
    ["Contact", values.contact],
    ["What the business does", values.about],
    ["Problem to solve", values.problem],
    ["Additional details", values.details || "—"],
  ];
  const html = `<div style="font-family:system-ui,sans-serif;max-width:640px">
<h2 style="margin:0 0 16px">New project enquiry</h2>
${rows.map(([k, v]) => `<p style="margin:0 0 14px"><strong>${esc(k)}</strong><br>${esc(v).replace(/\n/g, "<br>")}</p>`).join("")}
</div>`;
  const text = rows.map(([k, v]) => `${k}:\n${v}`).join("\n\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `New enquiry — ${values.business}`,
        reply_to: values.contact.includes("@") ? values.contact : undefined,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return Response.json({ ok: false, error: "We couldn't send your enquiry right now. Please try WhatsApp or email." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Enquiry send failed", err);
    return Response.json({ ok: false, error: "We couldn't send your enquiry right now. Please try WhatsApp or email." }, { status: 502 });
  }
}
