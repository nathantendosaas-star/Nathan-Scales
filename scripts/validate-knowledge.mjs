import { readFile } from "node:fs/promises";
import path from "node:path";

const publicDir = path.join(process.cwd(), "public");
const base = "https://nathanscales.vercel.app";
const manifest = JSON.parse(await readFile(path.join(publicDir, "knowledge", "manifest.json"), "utf8"));
const routes = new Set(manifest.map((entry) => entry.path));
const titles = new Set();
const errors = [];

function fail(route, message) { errors.push(route + ": " + message); }

for (const entry of manifest) {
  if (!entry.path.startsWith("/knowledge/") || !entry.path.endsWith("/")) {
    fail(entry.path, "route must be inside /knowledge/ and end with /");
    continue;
  }
  if (titles.has(entry.title)) fail(entry.path, "duplicate manifest title");
  titles.add(entry.title);

  const file = path.join(publicDir, entry.path.slice(1), "index.html");
  let html;
  try { html = await readFile(file, "utf8"); }
  catch { fail(entry.path, "standalone HTML file missing"); continue; }

  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1]?.trim();
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1]?.trim();
  const robots = html.match(/<meta name="robots" content="([^"]+)"/i)?.[1]?.toLowerCase();
  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;

  if (!title) fail(entry.path, "missing title");
  if (!description || description.length < 50) fail(entry.path, "missing or short meta description");
  if (canonical !== base + entry.path) fail(entry.path, "canonical URL mismatch");
  if (!robots || !robots.includes("index") || !robots.includes("follow") || robots.includes("noindex")) fail(entry.path, "page is not index,follow");
  if (h1Count !== 1) fail(entry.path, "expected one H1, found " + h1Count);
  if (!html.includes('property="og:title"') || !html.includes('property="og:description"') || !html.includes('property="og:url"')) fail(entry.path, "missing Open Graph metadata");

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (blocks.length < 2) fail(entry.path, "expected Organization and page JSON-LD blocks");
  for (const block of blocks) {
    try { JSON.parse(block[1]); } catch { fail(entry.path, "invalid JSON-LD"); }
  }

  for (const match of html.matchAll(/href="(\/knowledge\/[^"]*)"/gi)) {
    let linked = match[1].split(/[?#]/)[0];
    if (/\.[a-z0-9]+$/i.test(linked)) continue;
    if (!linked.endsWith("/")) linked += "/";
    if (!routes.has(linked)) fail(entry.path, "Knowledge Hub link missing from manifest: " + linked);
  }
}

const sitemap = await readFile(path.join(publicDir, "sitemap.xml"), "utf8");
for (const route of routes) if (!sitemap.includes(base + route)) fail(route, "missing from sitemap.xml");

const robots = await readFile(path.join(publicDir, "robots.txt"), "utf8");
if (!/Allow:\s*\/knowledge\//i.test(robots)) fail("robots.txt", "missing Allow: /knowledge/");
if (!robots.includes("Sitemap: " + base + "/sitemap.xml")) fail("robots.txt", "sitemap URL mismatch");

await readFile(path.join(publicDir, "llms.txt"), "utf8").catch(() => fail("llms.txt", "missing AI discovery overview"));

if (errors.length) {
  console.error("NSM Knowledge Hub validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("NSM Knowledge Hub validation passed: " + manifest.length + " static pages, metadata, canonicals, indexability, JSON-LD, internal links, robots, sitemap and llms.txt.");
}
