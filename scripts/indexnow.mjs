// IndexNow: tell Bing (and the other IndexNow engines) which public URLs are
// new or changed. Google does not use IndexNow; Search Console covers it.
// Same tool as on haut-usa.com, pointed at the studio.
//
//   node scripts/indexnow.mjs /blog/some-article /ppf    specific paths
//   node scripts/indexnow.mjs --changed <base> <head>    pages touched between two commits
//   node scripts/indexnow.mjs --all                      every URL in the live sitemap
//   add --dry-run to print the list without sending
//
// The key is public by design: it is served at /<key>.txt so the engines can
// check that a submission comes from the site's owner. Only public page URLs
// are ever sent, and only the ones the live sitemap lists. IndexNow asks for
// changes, not the whole sitemap on every deploy.
import { execFileSync } from "node:child_process";

const HOST = "hautppfstudio.com";
const ORIGIN = `https://${HOST}`;
const KEY = "9a022b09aeabcb8cfb6b2a90be621444";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const rest = args.filter((a) => a !== "--dry-run");

/** app/foo/bar/page.tsx -> /foo/bar ; dynamic segments and the API are skipped. */
function routeFromPageFile(file) {
  const m = file.match(/^app\/(.*?)\/?page\.tsx$/);
  if (!m) return null;
  const route = "/" + m[1];
  if (/[[(]/.test(route) || /^\/api/.test(route)) return null;
  return route === "/" ? "/" : route.replace(/\/$/, "");
}

async function sitemapPaths() {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, "").replace(/\/$/, "") || "/");
}

/** Slugs declared in a file at a given commit. */
function slugsAt(ref, file) {
  try {
    const src = execFileSync("git", ["show", `${ref}:${file}`], { encoding: "utf8" });
    return new Set([...src.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]));
  } catch {
    return new Set();
  }
}

async function changedPaths(base, head) {
  const files = execFileSync("git", ["diff", "--name-only", base, head], { encoding: "utf8" })
    .split("\n")
    .filter(Boolean);
  const paths = new Set(files.map(routeFromPageFile).filter(Boolean));

  // Articles live in lib/data.ts and make pages in lib/makes.ts: a new slug
  // there is a new page. Send it and the list page that links to it.
  const registries = [
    { file: "lib/data.ts", prefix: "/blog", index: "/blog" },
    { file: "lib/makes.ts", prefix: "/ppf", index: "/ppf" },
  ];
  for (const { file, prefix, index } of registries) {
    if (!files.includes(file)) continue;
    const before = slugsAt(base, file);
    const added = [...slugsAt(head, file)].filter((s) => !before.has(s));
    for (const slug of added) paths.add(`${prefix}/${slug}`);
    if (added.length) paths.add(index);
  }

  const live = new Set(await sitemapPaths());
  return [...paths].filter((p) => live.has(p));
}

let paths;
if (rest[0] === "--all") paths = await sitemapPaths();
else if (rest[0] === "--changed") paths = await changedPaths(rest[1], rest[2]);
else paths = rest;

const urlList = [...new Set(paths)].map((p) => (p.startsWith("http") ? p : ORIGIN + (p === "/" ? "/" : p)));
if (urlList.length === 0) {
  console.log("IndexNow: nothing to submit.");
  process.exit(0);
}
console.log(`IndexNow: ${urlList.length} URL(s)\n` + urlList.map((u) => `  ${u}`).join("\n"));
if (dryRun) process.exit(0);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: HTTP ${res.status} ${res.statusText}`);
// 200 = accepted, 202 = accepted, key validation pending.
if (res.status !== 200 && res.status !== 202) process.exit(1);
