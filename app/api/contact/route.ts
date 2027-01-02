// Emails a contact-form message to Mark through Resend.
// Needs RESEND_API_KEY in the hosting environment (RESEND_FROM_EMAIL is optional).
const FIELDS = ["kind", "name", "business", "city", "interest", "checkup", "email", "phone", "message"] as const;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ ok: false }, { status: 400 });
  if (body.company_url) return Response.json({ ok: true }); // spam trap

  const v = Object.fromEntries(
    FIELDS.map((f) => [f, typeof body[f] === "string" ? body[f].trim().slice(0, 2000) : ""]),
  ) as Record<(typeof FIELDS)[number], string>;
  if (!v.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return Response.json({ ok: false }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL ?? "noreply@raintreems.com",
      to: "mark@raintreems.com",
      reply_to: v.email,
      subject: `${v.kind === "score" ? "Score request" : "Website inquiry"}: ${v.business || v.name}${v.city ? ` (${v.city})` : ""}`.replace(/\s+/g, " ").slice(0, 150),
      text: FIELDS.filter((f) => v[f]).map((f) => `${f}: ${v[f]}`).join("\n"),
    }),
  });
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
