import {
  topics,
  describe,
  inbox,
  services,
  budgets,
  timelines,
} from "../../contact";
import { courses } from "../../(Home)/institute/courses";
const attempts = new Map<string, { count: number; expires: number }>();
const reply = (status: number) =>
  Response.json({ accepted: status === 202 }, { status });
export async function POST(request: Request) {
  const { headers } = request;
  if (
    headers.get("sec-fetch-site") === "cross-site" ||
    !headers.get("content-type")?.startsWith("application/json")
  )
    return reply(403);
  if (Number(headers.get("content-length")) > 12000) return reply(413);
  const raw = await request.text();
  if (raw.length > 12000) return reply(413);
  let data: Record<string, string>;
  try {
    const d = JSON.parse(raw);
    if (
      !d ||
      Array.isArray(d) ||
      typeof d !== "object" ||
      Object.values(d).some((x) => typeof x !== "string")
    )
      return reply(400);
    data = Object.fromEntries(
      Object.entries(d as Record<string, string>).map(([k, v]) => [
        k,
        v.trim(),
      ]),
    );
  } catch {
    return reply(400);
  }
  const { email, topic, name, message } = data;
  if (
    data.website ||
    !Object.hasOwn(topics, topic) ||
    !email ||
    email.length > 180 ||
    !/^([^\s@<>;,]+)@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email)
  )
    return reply(400);
  if (!["newsletter", "unsubscribe"].includes(topic) && (!name || !message))
    return reply(400);
  if (
    Object.entries(data).some(
      ([k, v]) =>
        v.length > (k === "message" ? 1800 : 240) ||
        (k !== "message" && /[\r\n]/.test(v)),
    )
  )
    return reply(400);
  if (
    (data.service && !services.includes(data.service)) ||
    (data.budget && !budgets.includes(data.budget)) ||
    (data.timeline && !timelines.includes(data.timeline)) ||
    (data.course && !courses.some((c) => c.title === data.course))
  )
    return reply(400);
  const now = Date.now();
  for (const [k, v] of attempts) if (v.expires <= now) attempts.delete(k);
  const ip = headers.get("x-real-ip") || "local";
  const entry = attempts.get(ip) ?? { count: 0, expires: now + 60000 };
  if (++entry.count > 6 || attempts.size >= 5000) return reply(429);
  attempts.set(ip, entry);
  const key = process.env.RESEND_API_KEY,
    from = process.env.ENQUIRY_FROM;
  if (!key || !from) return reply(503);
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [inbox],
        reply_to: email,
        subject: "VigorTech · " + topics[topic as keyof typeof topics],
        text: describe(data),
      }),
      signal: AbortSignal.timeout(9000),
    });
    return reply(r.ok && (await r.json()).id ? 202 : 502);
  } catch {
    return reply(502);
  }
}
