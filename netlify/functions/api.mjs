// bayorbayor shared API on Netlify: lunches live in Netlify Blobs.
// Passwords are set and changed from inside the app (no Netlify settings needed):
//  - office password: opens the app
//  - admin password: needed to change passwords
import { getStore } from "@netlify/blobs";
import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const hash = (pw) => {
  const salt = randomBytes(16).toString("hex");
  return salt + ":" + scryptSync(String(pw), salt, 32).toString("hex");
};
const check = (pw, stored) => {
  if (typeof pw !== "string" || typeof stored !== "string" || !stored.includes(":")) return false;
  const [salt, h] = stored.split(":");
  const a = scryptSync(pw, salt, 32), b = Buffer.from(h, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
};
const body = async (req) => { try { return await req.json(); } catch { return {}; } };
const okPw = (p) => typeof p === "string" && p.length >= 6 && p.length <= 100;

export default async (req) => {
  const url = new URL(req.url);
  const parts = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  const settings = getStore({ name: "settings", consistency: "strong" });
  const cfg = await settings.get("auth", { type: "json" });

  if (parts[0] === "health") return json({ ok: true, app: "bayorbayor", configured: !!cfg });

  // First visit: choose the passwords
  if (parts[0] === "setup" && req.method === "POST") {
    if (cfg) return json({ error: "already set up" }, 409);
    const b = await body(req);
    if (!okPw(b.password) || !okPw(b.admin)) return json({ error: "Use 6 or more characters for both." }, 400);
    await settings.setJSON("auth", { pass: hash(b.password), admin: hash(b.admin) });
    return json({ ok: true });
  }
  if (!cfg) return json({ error: "not set up" }, 409);

  if (parts[0] === "login" && req.method === "POST") {
    const b = await body(req);
    if (check(b.password, cfg.pass)) return json({ ok: true });
    await sleep(700);
    return json({ ok: false }, 401);
  }

  // Change passwords: needs the admin password
  if (parts[0] === "password" && req.method === "POST") {
    const b = await body(req);
    if (!check(b.admin, cfg.admin)) { await sleep(700); return json({ error: "Admin password is wrong." }, 403); }
    if (b.password !== undefined && !okPw(b.password)) return json({ error: "New password needs 6 or more characters." }, 400);
    if (b.newAdmin !== undefined && b.newAdmin !== "" && !okPw(b.newAdmin)) return json({ error: "New admin password needs 6 or more characters." }, 400);
    const next = { ...cfg };
    if (b.password) next.pass = hash(b.password);
    if (b.newAdmin) next.admin = hash(b.newAdmin);
    await settings.setJSON("auth", next);
    return json({ ok: true });
  }

  if (!check(req.headers.get("x-pass") || "", cfg.pass)) return json({ error: "unauthorized" }, 401);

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
    if (req.method === "DELETE") { await store.delete(id); return json({ ok: true }); }
  }
  return json({ error: "not found" }, 404);
};

export const config = { path: "/api/*" };
