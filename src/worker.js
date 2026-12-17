const json = (d, status = 200) => Response.json(d, { status, headers: { "cache-control": "no-store" } });
const hash = async s => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (pathname !== "/api/calendar" && pathname !== "/api/login") return env.ASSETS.fetch(req);
    if (pathname === "/api/calendar" && req.method === "GET")
      return json({ booked: (await env.CALENDAR.get("booked", "json")) || [] });

    const ip = req.headers.get("cf-connecting-ip") || "local";
    if (!(await env.LIMITER.limit({ key: ip })).success) return json({ error: "Too many tries. Wait a minute." }, 429);
    if (!env.ADMIN_PASSWORD) return json({ error: "No admin password has been set." }, 500);
    const [a, b] = await Promise.all([hash(req.headers.get("x-password") || ""), hash(encodeURIComponent(env.ADMIN_PASSWORD))]);
    if (!crypto.subtle.timingSafeEqual(a, b)) return json({ error: "Wrong password." }, 401);

    if (pathname === "/api/login" && req.method === "POST") return json({ ok: true });
    if (pathname === "/api/calendar" && req.method === "PUT") {
      const { booked } = await req.json().catch(() => ({}));
      if (!Array.isArray(booked) || booked.length > 1500 || !booked.every(d => /^\d{4}-\d{2}-\d{2}$/.test(d)))
        return json({ error: "Invalid dates." }, 400);
      await env.CALENDAR.put("booked", JSON.stringify(booked));
      return json({ ok: true });
    }
    return json({ error: "Not found." }, 404);
  }
};
