import { cp, readFile, rm, writeFile } from "node:fs/promises";

// Copy the already validated build. The Yandex distribution remains untouched.
const source = new URL("../dist/", import.meta.url);
const target = new URL("../dist-standalone/", import.meta.url);
const html = await readFile(new URL("index.html", source), "utf8");
const marker = '<meta name="whiletrue-platform" content="standalone" />';
if (!/<\/head>/i.test(html) || /whiletrue-platform/i.test(html)) {
  throw new Error("Expected an unmarked production index.html with a head");
}
await rm(target, { recursive: true, force: true });
await cp(source, target, { recursive: true });
await writeFile(new URL("index.html", target), html.replace(/<\/head>/i, match => marker + "\n" + match));
console.log("Standalone distribution prepared in dist-standalone; original dist unchanged.");
