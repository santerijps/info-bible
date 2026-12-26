// Production build: bundles src/index.html into dist/ as a static site.
// Fonts stay separate files (inlined, they would block the first paint).
import { cp, rm } from "node:fs/promises";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const out = join(root, "dist");
await rm(out, { recursive: true, force: true });

const result = await Bun.build({
	entrypoints: [join(root, "src/index.html")],
	outdir: out,
	minify: true,
	sourcemap: "linked",
	external: ["./fonts/*"],
	define: { "process.env.NODE_ENV": '"production"' },
});
if (!result.success) {
	for (const log of result.logs) console.error(log);
	process.exit(1);
}
await cp(join(root, "src/fonts"), join(out, "fonts"), { recursive: true });
await cp(join(root, "public"), out, { recursive: true });

for (const o of result.outputs) {
	const name = o.path.slice(out.length + 1).padEnd(28);
	console.log(`  ${name} ${(o.size / 1024).toFixed(1).padStart(7)} KB`);
}
console.log("  fonts/ and public/ copied");
