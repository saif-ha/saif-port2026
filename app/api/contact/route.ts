import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { email, origin } from "../../../content/site";
export const runtime = "nodejs";
const redisConfigured = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
);
const limiter = redisConfigured
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(3, "10 m"),
      prefix: "portfolio:contact",
      analytics: false,
    })
  : null;
const reply = (status: number, error?: string) =>
  NextResponse.json(error ? { error } : { ok: true }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
export async function POST(req: NextRequest) {
  const allowed = new Set([origin]);
  if (process.env.NODE_ENV !== "production") allowed.add(req.nextUrl.origin);
  if (!allowed.has(req.headers.get("origin") || ""))
    return reply(403, "origin");
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return reply(415, "content_type");
  if (Number(req.headers.get("content-length")) > 20000)
    return reply(413, "size");
  let fields: Record<string, unknown>;
  try {
    const reader = req.body?.getReader();
    if (!reader) return reply(400, "body");
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 20000) {
        await reader.cancel();
        return reply(413, "size");
      }
      chunks.push(value);
    }
    const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return reply(400, "body");
    fields = parsed;
  } catch {
    return reply(400, "body");
  }
  if (typeof fields.website === "string" && fields.website.length)
    return reply(200);
  const { name, email: sender, message } = fields;
  if (
    typeof name !== "string" ||
    typeof sender !== "string" ||
    typeof message !== "string"
  )
    return reply(400, "fields");
  if (
    name.trim().length < 1 ||
    name.length > 100 ||
    sender.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender) ||
    /[\r\n\x00]/.test(name + sender) ||
    message.trim().length < 10 ||
    message.length > 5000 ||
    message.includes("\x00")
  )
    return reply(400, "validation");
  // Fail closed: no local-memory limit pretending to protect distributed Vercel functions.
  if (
    !limiter ||
    !process.env.RESEND_API_KEY ||
    !process.env.CONTACT_FROM_EMAIL
  )
    return reply(503, "not_configured");
  try {
    // Vercel overwrites this header; on other hosts configure a trusted ingress explicitly.
    const ip = process.env.VERCEL
      ? req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
      : undefined;
    const key = ip || "shared";
    const limited = await limiter.limit(key);
    if (!limited.success)
      return NextResponse.json(
        { error: "rate_limit" },
        {
          status: 429,
          headers: {
            "Retry-After": String(
              Math.max(1, Math.ceil((limited.reset - Date.now()) / 1000)),
            ),
          },
        },
      );
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [email],
        reply_to: sender,
        subject: `Portfolio contact: ${name.trim()}`,
        text: `Name: ${name.trim()}\nEmail: ${sender}\n\n${message.trim()}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) return reply(502, "delivery");
    return reply(200);
  } catch {
    return reply(503, "unavailable");
  }
}
