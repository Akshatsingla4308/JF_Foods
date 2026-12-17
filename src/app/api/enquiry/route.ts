import { createHash } from "node:crypto";
import { validateEnquiry } from "@/lib/enquiry";
export const runtime = "nodejs";
const attempts = new Map<string, { count: number; until: number }>();
const sent = new Map<string, { hash: string; until: number }>();
function json(
  message: string,
  status = 200,
  extra: Record<string, unknown> = {},
) {
  return Response.json(
    { message, ...extra },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(request: Request) {
  const expected = new URL(process.env.NEXT_PUBLIC_SITE_URL || request.url)
    .origin;
  if (request.headers.get("origin") !== expected)
    return json(
      "This request could not be verified. Please reload the page.",
      403,
    );
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return json("Unsupported request format.", 415);
  if (Number(request.headers.get("content-length") || 0) > 16384)
    return json("Your message is too large.", 413);
  const reader = request.body?.getReader();
  if (!reader) return json("The enquiry is empty.", 400);
  let input: Record<string, unknown>;
  try {
    let size = 0;
    const parts: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        return json("Your message is too large.", 413);
      }
      parts.push(value);
    }
    input = JSON.parse(Buffer.concat(parts).toString("utf8"));
    if (!input || typeof input !== "object" || Array.isArray(input))
      return json("Invalid enquiry.", 400);
  } catch {
    return json("Invalid enquiry.", 400);
  }
  if (input.website)
    return json(
      "The enquiry could not be verified. Please contact us directly.",
      400,
    );
  const age = Date.now() - Number(input.startedAt);
  if (!Number.isFinite(age) || age < 1500 || age > 86400000)
    return json(
      "Please take a moment to review the form, then submit again.",
      400,
    );
  const { data, errors } = validateEnquiry(input);
  if (Object.keys(errors).length)
    return json("Please check the highlighted fields.", 422, { errors });
  const now = Date.now();
  for (const [key, v] of attempts) if (v.until < now) attempts.delete(key);
  for (const [key, v] of sent) if (v.until < now) sent.delete(key);
  const ip =
    process.env.TRUST_PROXY === "true"
      ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      : undefined;
  const identity = createHash("sha256")
    .update(ip || data.email.toLowerCase())
    .digest("hex");
  const entry = attempts.get(identity) || { count: 0, until: now + 600000 };
  if (entry.count >= 5)
    return json(
      "Too many attempts. Please try again in 10 minutes or contact us directly.",
      429,
    );
  entry.count++;
  attempts.set(identity, entry);
  // In-memory limits are per process. Configure an edge rate limit for multi-instance hosting.
  if (attempts.size > 10000)
    return json("The enquiry service is busy. Please try again later.", 503);
  const key = request.headers.get("idempotency-key") || "";
  if (!/^[\da-f-]{36}$/i.test(key))
    return json("Please reload the form and try again.", 400);
  const hash = createHash("sha256").update(JSON.stringify(data)).digest("hex");
  const previous = sent.get(key);
  if (previous) {
    return previous.hash === hash
      ? json("Thank you. Your enquiry has been sent to our team.")
      : json(
          "The form changed. Please reload before sending a new enquiry.",
          409,
        );
  }
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const to = process.env.ENQUIRY_TO;
  if (!apiKey || !from || !to)
    return json(
      "Online enquiries are not available yet. Please email salesandmarketing@jadlifoods.net or call +91-11-27555459.",
      503,
    );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": key,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Website enquiry: ${data.product}`,
        text: Object.entries(data)
          .map(([k, v]) => `${k.toUpperCase()}: ${v}`)
          .join("\n\n"),
      }),
    });
    if (!response.ok)
      return json(
        "Your enquiry could not be sent. Please try again later or contact our team directly.",
        502,
      );
    const result = await response.json();
    if (typeof result.id !== "string")
      return json(
        "Delivery could not be confirmed. Please contact our team directly.",
        502,
      );
    sent.set(key, { hash, until: now + 86400000 });
    return json("Thank you. Your enquiry has been sent to our team.");
  } catch {
    return json(
      "Delivery could not be confirmed. Please retry or email our team directly.",
      502,
    );
  }
}
