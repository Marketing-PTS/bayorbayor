// bayorbayor shared API: stores lunches in Netlify Blobs, protected by APP_PASSWORD.
// Set APP_PASSWORD in Netlify: Site configuration -> Environment variables.
import { getStore } from "@netlify/blobs";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

const password = () => process.env.APP_PASSWORD || "";
const authed = (req) => password() !== "" && req.headers.get("x-pass") === password();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async (req) => {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);

  if (parts[0] === "health") {
    return json({ ok: true, app: "bayorbayor", configured: password() !== "" });
  }

  if (parts[0] === "login" && req.method === "POST") {
    let body = {};
    try { body = await req.json(); } catch {}
    if (password() !== "" && body.password === password()) return json({ ok: true });
    await sleep(700); // slow down guessing
    return json({ ok: false }, 401);
  }

  if (!authed(req)) return json({ error: "unauthorized" }, 401);

  const store = getStore({ name: "lunches", consistency: "strong" });

  if (parts[0] === "lunches") {
    if (req.method === "GET" && parts.length === 1) {
      const { blobs } = await store.list();
      const all = await Promise.all(
        blobs.map((b) => store.get(b.key, { type: "json" }).then((v) => (v ? { ...v, id: b.key } : null)))
      );
      return json(all.filter(Boolean));
    }

    const id = parts[1];
    if (!id || !/^[a-z0-9]{4,24}$/i.test(id)) return json({ error: "bad id" }, 400);

    if (req.method === "PUT") {
      const text = await req.text();
      if (text.length > 200_000) return json({ error: "too big" }, 413);
      let value;
      try { value = JSON.parse(text); } catch { return json({ error: "bad json" }, 400); }
      if (!value || typeof value !== "object" || Array.isArray(value)) return json({ error: "bad body" }, 400);
      delete value.id;
      await store.setJSON(id, value);
      return json({ ok: true });
    }

    if (req.method === "DELETE") {
      await store.delete(id);
      return json({ ok: true });
    }
  }

  return json({ error: "not found" }, 404);
};

export const config = { path: "/api/*" };
