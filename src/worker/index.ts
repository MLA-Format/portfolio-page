import { Hono, type Context } from "hono";
import { PROFILE } from "../react-app/profile";
import { ogCard } from "./og";

const app = new Hono<{ Bindings: Env }>();

// Read-only proxy to the backend worker over its service binding.
// /api/skills -> backend /skills, /api/ -> backend /
app.get("/api/*", (c) => {
	const url = new URL(c.req.url);
	url.pathname = url.pathname.replace(/^\/api/, "") || "/";
	return c.env.worker.fetch(new Request(url, c.req.raw));
});

// FastAPI's interactive docs. The page loads /openapi.json from this origin, so that is
// proxied too, with its server set to /api so "Try it out" goes through the proxy above.
app.get("/docs", (c) => c.env.worker.fetch(c.req.raw));
app.get("/openapi.json", async (c) => {
	const res = await c.env.worker.fetch(c.req.raw);
	if (!res.ok) return res;
	const spec = await res.json<Record<string, unknown>>();
	return c.json({ ...spec, servers: [{ url: "/api" }] });
});

async function serveR2(c: Context<{ Bindings: Env }>, key: string) {
	const object = key ? await c.env.bucket.get(key) : null;
	if (!object) return c.notFound();

	const headers = new Headers();
	object.writeHttpMetadata(headers);
	headers.set("etag", object.httpEtag);
	headers.set("cache-control", "public, max-age=86400");
	return new Response(object.body, { headers });
}

// R2 objects by key, e.g. /media/icons/python.svg -> key "icons/python.svg".
app.get("/media/*", (c) => serveR2(c, c.req.path.slice("/media/".length)));

// The resume at a short, shareable URL.
app.get("/resume.pdf", (c) => serveR2(c, "resume.pdf"));

// The image LinkedIn and other sites show for a link to this one: a screenshot of the card in og.ts.
app.get("/og-image.png", async (c) => {
	const res = await c.env.worker.fetch(new URL("/education", c.req.url));
	const [latest] = res.ok ? await res.json<{ school: string; degree: string }[]>() : [];
	// "University of Central Florida" -> "UCF"
	const degree = latest ? `${latest.degree}, ${latest.school.replace(/[^A-Z]/g, "")}` : null;
	const photo = PROFILE.headshot && new URL(`/media/${PROFILE.headshot}`, c.req.url).href;
	const html = await ogCard(degree, photo);

	// Cached under a hash of the card, so changed text gets a new image right away. A replaced photo takes up to a day.
	const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(html)));
	const key = new URL(`/og-image.png?${hash.join("-")}`, c.req.url);
	const cached = await caches.default.match(key);
	if (cached) return cached;

	const screenshot = await c.env.browser.quickAction("screenshot", {
		html,
		viewport: { width: 1200, height: 630 },
		gotoOptions: { waitUntil: "load" }, // Waits for the photo.
	});
	if (!screenshot.ok) return c.text("The preview image could not be created.", 502);

	const image = new Response(screenshot.body, {
		headers: { "content-type": "image/png", "cache-control": "public, s-maxage=86400" },
	});
	c.executionCtx.waitUntil(caches.default.put(key, image.clone()));
	return image;
});

export default app;
