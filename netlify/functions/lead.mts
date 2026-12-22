/* Relays a submitted lead to every configured destination.
   Destinations live in env vars, so their URLs (and any token inside one) never appear in the page
   source, and the requests leave the server rather than the browser, where a blocker could drop them. */

const DESTINATIONS = [
  { name: 'automation', env: 'LEAD_WEBHOOK_URL', tokenEnv: 'LEAD_WEBHOOK_TOKEN', headerEnv: 'LEAD_WEBHOOK_AUTH_HEADER' },
  { name: 'partner', env: 'PARTNER_WEBHOOK_URL', tokenEnv: 'PARTNER_WEBHOOK_TOKEN', headerEnv: 'PARTNER_WEBHOOK_AUTH_HEADER' }
];

/* The browser waits for this response before redirecting to the booking page, so a destination that
   hangs must not strand the visitor. */
const TIMEOUT_MS = 6000;

export default async (req: Request) => {
  const targets = DESTINATIONS
    .map((d) => ({
      ...d,
      url: Netlify.env.get(d.env),
      token: Netlify.env.get(d.tokenEnv),
      /* Endpoints differ on where the credential goes: X-API-Key, X-Secret-Key, Authorization, ... */
      header: Netlify.env.get(d.headerEnv) || 'Authorization'
    }))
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
        headers: {
          'Content-Type': 'application/json',
          /* Some endpoints read the credential from a header rather than the URL. Set the matching
             *_TOKEN env var when they do, and *_AUTH_HEADER if the header is not Authorization. The
             value is sent verbatim, so a scheme such as "Bearer " belongs in the token itself. Leave
             *_TOKEN unset and nothing extra is sent. */
          ...(t.token ? { [t.header]: t.token } : {})
        },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });
      if (sent.ok) { return { name: t.name, ok: true, status: sent.status }; }
      /* Only on failure, and capped, so a destination that holds the connection open cannot stall us:
         without this a rejection is just a number, and the reason is the whole point. */
      const detail = await Promise.race([
        sent.text().then((t) => t.slice(0, 300)),
        new Promise<string>((r) => setTimeout(() => r('(no body read in time)'), 1500))
      ]).catch(() => '(body unreadable)');
      return { name: t.name, ok: false, status: sent.status, detail };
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
