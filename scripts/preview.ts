// Serves the production build in dist/ to check it as the static site it is.
// Usage: bun run build && bun run preview
import { join, normalize } from "node:path";

const root = join(import.meta.dir, "..", "dist");
const server = Bun.serve({
	port: Number(process.env.PORT ?? 4173),
	hostname: "127.0.0.1",
	async fetch(req) {
		const path = normalize(
			decodeURIComponent(new URL(req.url).pathname),
		).replace(/^([/\\])+/, "");
		if (path.startsWith(".."))
			return new Response("Not found", { status: 404 });
		const file = Bun.file(join(root, path || "index.html"));
		return (await file.exists())
			? new Response(file)
			: new Response(Bun.file(join(root, "index.html")));
	},
});
console.log(`Previewing dist/ at ${server.url}`);
