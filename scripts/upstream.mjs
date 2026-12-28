// Fetches what the site takes from the Komorebi repository, at build time:
//   - the latest release from the GitHub API: tag, date, and the name, size, download URL and
//     SHA-256 of the installer (komorebi-<version>-setup.exe) and of the portable zip
//     (komorebi-<version>-portable-x64.zip, new in 1.0). Read both hashes from SHA256SUMS
//     and compare them with the installer sidecar and GitHub asset digests when available.
//   - CHANGELOG.md, PRIVACY.md and README.md at that release's tag
// and writes them to .generated/ (ignored by git). When the network or the API fails, it
// falls back to the snapshot committed in upstream/, so a build never depends on GitHub.
//
//   node scripts/upstream.mjs            fetch, or fall back to upstream/
//   node scripts/upstream.mjs --snapshot fetch and refresh upstream/ or fail (commit the result)
//   KOMOREBI_UPSTREAM_OFFLINE=1          use upstream/ only
//   KOMOREBI_UPSTREAM_LOCAL=<checkout>   preview a version that is not released yet: the three
//                                        files from a local Komorebi checkout, the version from
//                                        its Cargo.toml (its "Unreleased" changelog entry dated
//                                        today) and the file names its release will have, with
//                                        no size or hash. For checking the site only, never for
//                                        a deploy; it leaves upstream/ alone.
//
// GITHUB_TOKEN, when set, is sent to the API to raise the rate limit. It is never printed.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { releaseNotes } from "../src/lib/release-notes.ts";

const REPO = "RusticStack/komorebi";
const FILES = ["CHANGELOG.md", "PRIVACY.md", "README.md"];

async function get(url, accept) {
  const headers = { "User-Agent": "komorebi-website-build", Accept: accept };
  if (process.env.GITHUB_TOKEN && url.startsWith("https://api.github.com/")) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response;
}

async function fetchRelease() {
  const response = await get(`https://api.github.com/repos/${REPO}/releases/latest`, "application/vnd.github+json");
  const data = await response.json();
  const tag = data.tag_name;
  if (!/^v\d+\.\d+\.\d+$/.test(tag) || data.draft || data.prerelease || !Number.isFinite(Date.parse(data.published_at))
      || data.html_url !== `https://github.com/${REPO}/releases/tag/${tag}`) {
    throw new Error("Expected a published stable Komorebi release");
  }
  const version = tag.slice(1);
  const asset = (name) => {
    const item = data.assets.find((a) => a.name === name);
    const url = `https://github.com/${REPO}/releases/download/${tag}/${name}`;
    if (!item || !Number.isSafeInteger(item.size) || item.size <= 0 || item.browser_download_url !== url) {
      throw new Error(`Missing or invalid asset for ${tag}: ${name}`);
    }
    return item;
  };
  const installer = asset(`komorebi-${version}-setup.exe`);
  const portable = asset(`komorebi-${version}-portable-x64.zip`);
  const sumsAsset = asset("SHA256SUMS");
  const sha256Asset = asset(`${installer.name}.sha256`);

  // Match each checksum to its filename, including binary-mode "*name" lines.
  const text = await (await get(sumsAsset.browser_download_url, "text/plain")).text();
  const sums = new Map();
  for (const line of text.split(/\r?\n/)) {
    const match = /^([0-9a-f]{64})\s+\*?(\S+)$/i.exec(line.trim());
    if (!match) continue;
    const [, hash, name] = match;
    if (sums.has(name) && sums.get(name) !== hash.toLowerCase()) throw new Error(`Conflicting checksums for ${name}`);
    sums.set(name, hash.toLowerCase());
  }
  const file = (item) => {
    const sha256 = sums.get(item.name);
    if (!sha256 || (item.digest && item.digest !== `sha256:${sha256}`)) {
      throw new Error(`Missing or inconsistent SHA-256 for ${item.name}`);
    }
    return { name: item.name, size: item.size, url: item.browser_download_url, sha256 };
  };
  // The app uses the installer sidecar. Do not publish a different checksum on the site.
  const setup = file(installer);
  const checksum = await (await get(sha256Asset.browser_download_url, "text/plain")).text();
  const match = /^([0-9a-f]{64})(?:[ \t]+\*?(\S+))?$/i.exec(checksum.trim());
  if (!match || match[1].toLowerCase() !== setup.sha256 || (match[2] && match[2] !== installer.name)) {
    throw new Error(`Installer .sha256 disagrees with SHA256SUMS for ${installer.name}`);
  }
  return {
    tag,
    version,
    name: data.name,
    publishedAt: data.published_at,
    htmlUrl: data.html_url,
    installer: { ...setup, sha256Url: sha256Asset.browser_download_url },
    portable: file(portable),
    sha256sumsUrl: sumsAsset.browser_download_url,
  };
}

function useSnapshot(snapshot, out, reason) {
  console.warn(`upstream: using the committed snapshot (${reason})`);
  for (const file of [...FILES, "release.json"]) {
    const source = join(snapshot, file);
    if (!existsSync(source)) throw new Error(`upstream: no snapshot of ${file} in upstream/`);
    copyFileSync(source, join(out, file));
  }
}

function useLocal(dir, out) {
  const read = (file) => readFileSync(join(dir, file), "utf8").replace(/\r\n/g, "\n");
  const pkg = read("Cargo.toml").split(/^(?=\[)/m).find((section) => section.startsWith("[package]")) ?? "";
  const version = /^version\s*=\s*"([^"]+)"/m.exec(pkg)?.[1];
  if (!version) throw new Error(`upstream: no [package] version in ${join(dir, "Cargo.toml")}`);
  const today = new Date().toISOString().slice(0, 10);
  const tag = `v${version}`;
  const download = (name) => `https://github.com/${REPO}/releases/download/${tag}/${name}`;
  const texts = Object.fromEntries(FILES.map((file) => [file, read(file)]));
  texts["CHANGELOG.md"] = texts["CHANGELOG.md"].replace(`## [${version}] - Unreleased`, `## [${version}] - ${today}`);
  const installer = `komorebi-${version}-setup.exe`;
  const portable = `komorebi-${version}-portable-x64.zip`;
  const release = {
    tag,
    version,
    name: `Komorebi ${version}`,
    publishedAt: `${today}T00:00:00Z`,
    htmlUrl: `https://github.com/${REPO}/releases/tag/${tag}`,
    installer: { name: installer, size: null, url: download(installer), sha256: null, sha256Url: download(`${installer}.sha256`) },
    portable: { name: portable, size: null, url: download(portable), sha256: null },
    sha256sumsUrl: download("SHA256SUMS"),
    preview: true,
    fetchedFrom: dir,
  };
  writeFileSync(join(out, "release.json"), `${JSON.stringify(release, null, 2)}\n`);
  for (const file of FILES) writeFileSync(join(out, file), texts[file]);
  console.warn(`upstream: PREVIEW of ${tag} from ${dir}, not a release: do not deploy this build`);
}

export async function syncUpstream({ root, writeSnapshot, offline, local }) {
  if (writeSnapshot && (offline || local)) throw new Error("--snapshot requires an online release, without offline or local overrides");
  if (offline && local) throw new Error("Choose either KOMOREBI_UPSTREAM_OFFLINE or KOMOREBI_UPSTREAM_LOCAL");
  const out = join(root, ".generated");
  const snapshot = join(root, "upstream");
  mkdirSync(out, { recursive: true });
  if (local) return useLocal(resolve(local), out);
  if (offline) return useSnapshot(snapshot, out, "KOMOREBI_UPSTREAM_OFFLINE=1");
  let release;
  const texts = {};
  try {
    release = await fetchRelease();
    for (const file of FILES) {
      const response = await get(`https://raw.githubusercontent.com/${REPO}/${release.tag}/${file}`, "text/plain");
      texts[file] = await response.text();
      if (!texts[file].trim()) throw new Error(`Empty ${file} at ${release.tag}`);
    }
    const latest = releaseNotes(texts["CHANGELOG.md"])[0];
    if (latest?.version !== release.version || !latest.markdown) {
      throw new Error(`CHANGELOG.md does not start with a published entry for ${release.tag}`);
    }
  } catch (error) {
    if (writeSnapshot) throw error;
    return useSnapshot(snapshot, out, error instanceof Error ? error.message : String(error));
  }
  release.fetchedFrom = `https://github.com/${REPO}/tree/${release.tag}`;
  const json = `${JSON.stringify(release, null, 2)}\n`;
  writeFileSync(join(out, "release.json"), json);
  for (const file of FILES) writeFileSync(join(out, file), texts[file]);
  if (writeSnapshot) {
    mkdirSync(snapshot, { recursive: true });
    writeFileSync(join(snapshot, "release.json"), json);
    for (const file of FILES) writeFileSync(join(snapshot, file), texts[file]);
  }
  const committed = existsSync(join(snapshot, "release.json"))
    ? JSON.parse(readFileSync(join(snapshot, "release.json"), "utf8")).tag
    : "none";
  console.log(`upstream: ${release.tag} from GitHub (committed snapshot: ${committed})`);
  if (committed !== release.tag) console.warn("upstream: run pnpm sync:upstream and commit upstream/ to refresh offline builds");
}

if (import.meta.filename === resolve(process.argv[1] ?? "")) {
  await syncUpstream({
    root: resolve(import.meta.dirname, ".."),
    writeSnapshot: process.argv.includes("--snapshot"),
    offline: process.env.KOMOREBI_UPSTREAM_OFFLINE === "1",
    local: process.env.KOMOREBI_UPSTREAM_LOCAL,
  });
}
