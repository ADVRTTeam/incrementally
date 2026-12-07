/* Meta Conversions API relay. The browser posts { event_name, event_id, event_source_url, user_data }
   here; this hashes the personal data, adds the client IP and user agent, and forwards the event to Meta.
   Secrets: META_CAPI_TOKEN (Functions scope). META_DATASET_ID defaults to the pixel ID in site.config.js. */
import type { Config, Context } from "@netlify/functions";

const ALLOWED_EVENTS = new Set(["Lead", "Schedule"]);
const GRAPH = "https://graph.facebook.com/v21.0";

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");
async function hashed(value: string): Promise<string[] | undefined> {
  return value ? [await sha256(value)] : undefined;
}
function normalisePhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = "44" + digits.slice(1); // UK numbers typed with a leading zero
  return digits;
}

export default async (req: Request, context: Context) => {
  const token = Netlify.env.get("META_CAPI_TOKEN");
  const dataset = Netlify.env.get("META_DATASET_ID") || "1688455492830669";
  if (!token) return Response.json({ ok: false, error: "META_CAPI_TOKEN is not set" }, { status: 503 });

  let body: any;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "invalid json" }, { status: 400 }); }
  const eventName = clean(body?.event_name);
  if (!ALLOWED_EVENTS.has(eventName)) return Response.json({ ok: false, error: "unknown event" }, { status: 400 });

  const u = body?.user_data || {};
  const email = clean(u.email).toLowerCase();
  const phone = normalisePhone(clean(u.phone));
  const name = clean(u.name);
  const [firstName, ...rest] = name.split(/\s+/).filter(Boolean);
  const lastName = rest.join(" ");
  const userData: Record<string, unknown> = {
    client_ip_address: context.ip,
    client_user_agent: req.headers.get("user-agent") || undefined,
    em: await hashed(email),
    ph: await hashed(phone),
    fn: await hashed(firstName ? firstName.toLowerCase() : ""),
    ln: await hashed(lastName ? lastName.toLowerCase() : ""),
    fbp: clean(u.fbp) || undefined,
    fbc: clean(u.fbc) || undefined,
    country: [await sha256("gb")],
  };
  Object.keys(userData).forEach((k) => userData[k] === undefined && delete userData[k]);

  const event = {
    event_name: eventName,
    event_time: Math.floor(Date.now() / 1000),
    event_id: clean(body?.event_id) || crypto.randomUUID(),
    event_source_url: clean(body?.event_source_url) || undefined,
    action_source: "website",
    user_data: userData,
    custom_data: body?.custom_data && typeof body.custom_data === "object" ? body.custom_data : undefined,
  };
  const payload: Record<string, unknown> = { data: [event] };
  const testCode = Netlify.env.get("META_TEST_EVENT_CODE");
  if (testCode) payload.test_event_code = testCode;

  const res = await fetch(`${GRAPH}/${dataset}/events?access_token=${encodeURIComponent(token)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  if (!res.ok) {
    console.error("meta capi error", res.status, text.slice(0, 300));
    return Response.json({ ok: false, status: res.status }, { status: 502 });
  }
  return Response.json({ ok: true, event: eventName, event_id: event.event_id });
};

export const config: Config = { path: "/api/meta-event", method: ["POST"] };
