// Checks every page of the static build for the SEO basics and exits 1 on any problem:
// a title, a meta description, a canonical URL that matches the page, hreflang links for en, pt-PT
// and x-default, at least one JSON-LD block that parses, an <html lang>, and no title used twice.
// The 404 page is checked for noindex instead.
//   node scripts/check-seo.mjs [dist]
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { releaseId, releaseLink, releaseNotes } from "../src/lib/release-notes.ts";

const SITE = "https://komorebi.rusticstack.com";
const root = resolve(process.argv[2] ?? "dist");
const upstream = existsSync(".generated/release.json") ? ".generated" : "upstream";
const release = JSON.parse(readFileSync(join(upstream, "release.json"), "utf8"));
const notes = releaseNotes(readFileSync(join(upstream, "CHANGELOG.md"), "utf8"));
const files = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (entry.endsWith(".html")) files.push(full);
  }
})(root);

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (html, re) => {
  const m = re.exec(html);
  return m ? decode(m[1]).trim() : "";
};

const problems = [];
const titles = new Map();
const descriptions = new Map();

for (const file of files) {
  const rel = relative(root, file).replace(/\\/g, "/");
  const html = readFileSync(file, "utf8");
  const head = html.slice(0, html.indexOf("</head>"));
  const fail = (what) => problems.push(`${rel}: ${what}`);

  if (!/<html[^>]*\slang="[^"]+"/.test(html)) fail("no <html lang>");
  const title = attr(head, /<title>([^<]*)<\/title>/);
  if (!title) fail("no <title>");
  const description = attr(head, /<meta name="description" content="([^"]*)"/);
  if (!description) fail("no meta description");
  else if (description.length < 50 || description.length > 170) fail(`description is ${description.length} characters (want 50 to 170)`);

  if (rel === "404.html") {
    if (!/<meta name="robots" content="noindex"/.test(head)) fail("404 page is not noindex");
    continue;
  }

  if (title) titles.set(title, [...(titles.get(title) ?? []), rel]);
  if (description) descriptions.set(description, [...(descriptions.get(description) ?? []), rel]);

  const path = `/${rel.replace(/\.html$/, "").replace(/(^|\/)index$/, "")}`.replace(/\/$/, "") || "/";
  const expected = path === "/" ? SITE : `${SITE}${path}`;
  const canonical = attr(head, /<link rel="canonical" href="([^"]+)"/);
  if (!canonical) fail("no canonical");
  else if (canonical !== expected) fail(`canonical is ${canonical}, expected ${expected}`);

  for (const lang of ["en", "pt-PT", "x-default"]) {
    if (!new RegExp(`<link rel="alternate" hreflang="${lang}" href="https://`).test(head)) fail(`no hreflang ${lang}`);
  }
  const self = attr(head, new RegExp(`<link rel="alternate" hreflang="${path.startsWith("/pt") ? "pt-PT" : "en"}" href="([^"]+)"`));
  if (self && self !== expected) fail(`hreflang for its own language points to ${self}`);

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) fail("no JSON-LD");
  for (const [, json] of blocks) {
    try {
      const data = JSON.parse(json);
      if (!data["@context"] || !data["@type"]) fail("JSON-LD block without @context or @type");
    } catch {
      fail("JSON-LD that does not parse");
    }
  }
  if (!/<meta property="og:image" content="https:\/\//.test(head)) fail("no og:image");
  for (const p of ["og:title", "og:description", "og:url"]) if (!new RegExp(`<meta property="${p}" content="[^"]+"`).test(head)) fail(`no ${p}`);
  for (const n of ["twitter:card", "twitter:title", "twitter:description", "twitter:image"]) if (!new RegExp(`<meta name="${n}" content="[^"]+"`).test(head)) fail(`no ${n}`);
  if (!/<link rel="manifest" href="\/(pt\/)?manifest\.webmanifest"/.test(head)) fail("no manifest link");
  if (!/<link rel="icon" href="\/favicon\.svg"/.test(head) || !/<link rel="apple-touch-icon"/.test(head)) fail("no icons");

  // structured data by page type
  const data = blocks.map(([, json]) => {
    try {
      return JSON.parse(json);
    } catch {
      return {};
    }
  });
  const has = (type) => data.find((d) => d["@type"] === type);
  if (["index.html", "pt.html", "download.html", "pt/download.html"].includes(rel)) {
    const app = has("SoftwareApplication");
    if (!app) fail("no SoftwareApplication JSON-LD");
    else {
      if (String(app.offers?.price) !== "0") fail("SoftwareApplication offers.price is not 0");
      if (!/Windows 10/.test(app.operatingSystem ?? "") || !/Windows 11/.test(app.operatingSystem ?? "")) fail("SoftwareApplication operatingSystem is not Windows 10 and 11");
      const lang = rel.startsWith("pt") ? "/pt" : "";
      const expected = {
        softwareVersion: release.version,
        datePublished: release.publishedAt.slice(0, 10),
        downloadUrl: release.installer.url,
        installUrl: release.installer.url,
        releaseNotes: `${SITE}${lang}/changelog#${releaseId(release.version)}`,
        fileSize: release.installer.size ? `${(release.installer.size / 1e6).toFixed(1)} MB` : undefined,
      };
      for (const [field, value] of Object.entries(expected)) {
        if (app[field] !== value) fail(`SoftwareApplication.${field} does not match ${release.tag}`);
      }
    }
    if (!html.includes(`href="${release.installer.url}"`)) fail("missing installer link");
    if (rel.endsWith("download.html") && !release.preview) {
      for (const file of [release.installer, release.portable]) {
        const size = (file.size / 1e6).toFixed(1).replace(".", rel.startsWith("pt/") ? "," : ".");
        if (!html.includes(`href="${file.url}"`) || !html.includes(file.sha256) || !html.includes(`${size} MB`)) {
          fail(`incorrect download details for ${file.name}`);
        }
      }
      if (!html.includes(`href="${release.sha256sumsUrl}"`)) fail("missing SHA256SUMS link");
    }
  }
  if (/(^|\/)docs\/[^/]+\.html$/.test(rel) && !has("BreadcrumbList")) fail("help page without BreadcrumbList JSON-LD");
  if (/(^|\/)docs\/faq\.html$/.test(rel) && !has("FAQPage")) fail("FAQ without FAQPage JSON-LD");
}

for (const [title, pages] of titles) if (pages.length > 1) problems.push(`duplicate title "${title}": ${pages.join(", ")}`);
for (const [, pages] of descriptions) if (pages.length > 1) problems.push(`duplicate description: ${pages.join(", ")}`);

// robots.txt, the sitemap and the manifests
const read = (name) => {
  try {
    return readFileSync(join(root, name), "utf8");
  } catch {
    problems.push(`missing ${name}`);
    return "";
  }
};
if (!read("robots.txt").includes(`Sitemap: ${SITE}/sitemap.xml`)) problems.push("robots.txt does not name the sitemap");
if (!read("llms.txt").includes(release.installer.url)) problems.push("llms.txt is missing the current installer");
if (notes[0]?.version !== release.version) problems.push("changelog and release tag disagree");
for (const prefix of ["", "pt/"]) {
  const html = read(`${prefix}changelog.html`);
  const ids = [...html.matchAll(/ id="(v\d+-\d+-\d+)"/g)].map((match) => match[1]);
  if (ids.join() !== notes.map((note) => releaseId(note.version)).join()) problems.push(`${prefix}changelog.html has incorrect releases`);
  if (!read(`${prefix}privacy.html`).includes(`/blob/${release.tag}/PRIVACY.md`)) problems.push(`${prefix}privacy.html has the wrong tag`);
}
const rss = read("releases.xml");
const items = rss.match(/<item>[\s\S]*?<\/item>/g) ?? [];
if (items.length !== notes.length || notes.some(({ version }, i) =>
  !items[i].includes(`<title>Komorebi ${version}</title>`) ||
  !items[i].includes(`<link>${releaseLink(version)}</link>`) ||
  !items[i].includes(`>komorebi-${version}</guid>`)
)) problems.push("RSS items do not match changelog order");
const published = new Date(release.publishedAt).toUTCString();
if (!items[0]?.includes(`<pubDate>${published}</pubDate>`) || !rss.includes(`<lastBuildDate>${published}</lastBuildDate>`)) {
  problems.push("RSS publication time does not match the current release");
}
const urls = [...read("sitemap.xml").matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
if (urls.length !== files.length - 1) problems.push(`sitemap.xml has ${urls.length} urls for ${files.length - 1} indexable pages`);
for (const u of urls) for (const l of ["en", "pt-PT", "x-default"]) if (!u.includes(`hreflang="${l}"`)) problems.push(`sitemap url without hreflang ${l}: ${/<loc>([^<]*)/.exec(u)?.[1]}`);
for (const m of ["manifest.webmanifest", "pt/manifest.webmanifest"]) {
  try {
    const j = JSON.parse(read(m));
    if (!j.name || !j.icons?.length) problems.push(`${m} has no name or icons`);
  } catch {
    problems.push(`${m} does not parse`);
  }
}

console.log(`check-seo: ${files.length} pages`);
if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`check-seo: ${problems.length} problems`);
  process.exit(1);
}
console.log("check-seo: no problems");
