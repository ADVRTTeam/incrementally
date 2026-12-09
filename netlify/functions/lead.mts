/* Relays a submitted lead to the automation webhook.
   The destination lives in the LEAD_WEBHOOK_URL env var, so it never appears in the page source,
   and the request leaves the server rather than the browser, where a blocker could drop it. */
export default async (req: Request) => {
  const url = Netlify.env.get('LEAD_WEBHOOK_URL');
  if (!url) {
    return Response.json({ ok: false, error: 'LEAD_WEBHOOK_URL is not set' }, { status: 500 });
  }

  let lead: Record<string, unknown>;
  try {
    lead = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'expected a JSON body' }, { status: 400 });
  }

  try {
    const sent = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...lead, received_at: new Date().toISOString() })
    });
    /* The browser redirects to the booking page either way: a failed hand-off must not cost the booking. */
    return Response.json({ ok: sent.ok, status: sent.status }, { status: sent.ok ? 200 : 502 });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 502 });
  }
};

export const config = { path: '/api/lead', method: ['POST'] };
