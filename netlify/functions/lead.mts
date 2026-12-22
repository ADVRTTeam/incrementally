/* Relays a submitted lead to every configured destination.
   Destinations live in env vars, so their URLs (and any token inside one) never appear in the page
   source, and the requests leave the server rather than the browser, where a blocker could drop them. */

const DESTINATIONS = [
  { name: 'automation', env: 'LEAD_WEBHOOK_URL' },
  { name: 'partner', env: 'PARTNER_WEBHOOK_URL' }
];

/* The browser waits for this response before redirecting to the booking page, so a destination that
   hangs must not strand the visitor. */
const TIMEOUT_MS = 6000;

export default async (req: Request) => {
  const targets = DESTINATIONS
    .map((d) => ({ ...d, url: Netlify.env.get(d.env) }))
    .filter((d): d is typeof d & { url: string } => !!d.url);

  if (!targets.length) {
    return Response.json(
      { ok: false, error: `no lead destination configured (${DESTINATIONS.map((d) => d.env).join(', ')})` },
      { status: 500 }
    );
  }

  let lead: Record<string, unknown>;
  try {
    lead = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'expected a JSON body' }, { status: 400 });
  }

  const body = JSON.stringify({ ...lead, received_at: new Date().toISOString() });

  const results = await Promise.all(targets.map(async (t) => {
    try {
      const sent = await fetch(t.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });
      /* Read nothing from the response: some endpoints hold the connection open after the status. */
      return { name: t.name, ok: sent.ok, status: sent.status };
    } catch (err) {
      return { name: t.name, ok: false, error: String(err) };
    }
  }));

  /* One destination failing must not cost the booking: the browser redirects either way, and the
     status here is for the function log. */
  const ok = results.every((r) => r.ok);
  if (!ok) { console.error('lead relay: partial or total failure', JSON.stringify(results)); }
  return Response.json({ ok, results }, { status: ok ? 200 : 502 });
};

export const config = { path: '/api/lead', method: ['POST'] };
