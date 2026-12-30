import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { releaseLink, releaseNotes } from "../src/lib/release-notes.ts";
import { syncUpstream } from "./upstream.mjs";

const repo = "RusticStack/komorebi";
const installer = "komorebi-2.0.0-setup.exe";
const portable = "komorebi-2.0.0-portable-x64.zip";
const files = ["CHANGELOG.md", "PRIVACY.md", "README.md", "release.json"];
const base = `https://github.com/${repo}/releases`;
const download = `${base}/download/v2.0.0`;
const asset = (name) => ({ name, size: 100, browser_download_url: `${download}/${name}` });

function fixture(t) {
  const dir = join(import.meta.dirname, "..", ".generated");
  mkdirSync(dir, { recursive: true });
  const root = mkdtempSync(join(dir, "sync-test-"));
  t.after(() => rmSync(root, { recursive: true }));
  mkdirSync(join(root, "upstream"));
  for (const file of files) writeFileSync(join(root, "upstream", file), `old ${file}`);

  const release = {
    tag_name: "v2.0.0",
    published_at: "2026-01-03T17:58:00Z",
    html_url: `${base}/tag/v2.0.0`,
    assets: [asset("komorebi-1.0.0-setup.exe"), asset(installer), asset(portable), asset("SHA256SUMS"), asset(`${installer}.sha256`)],
  };
  const responses = {
    [`https://api.github.com/repos/${repo}/releases/latest`]: release,
    [`${download}/SHA256SUMS`]: `${"B".repeat(64)} *${portable}\r\n${"a".repeat(64)}  ${installer}\r\n`,
    [`${download}/${installer}.sha256`]: `${"a".repeat(64)}  ${installer}\n`,
    [`https://raw.githubusercontent.com/${repo}/v2.0.0/CHANGELOG.md`]: "## [2.0.0] - 2026-01-03\n\nNotes",
    [`https://raw.githubusercontent.com/${repo}/v2.0.0/PRIVACY.md`]: "Privacy",
    [`https://raw.githubusercontent.com/${repo}/v2.0.0/README.md`]: "Read me",
  };
  const fetch = t.mock.method(globalThis, "fetch", async (url) => {
    const body = responses[url];
    if (!body) return new Response(null, { status: 404 });
    return typeof body === "string" ? new Response(body) : Response.json(body);
  });
  const read = (folder) => files.map((name) => readFileSync(join(root, folder, name), "utf8"));
  return { root, release, responses, fetch, snapshot: () => read("upstream"), output: () => read(".generated") };
}

test("refresh selects exact assets, verifies both checksums and copies the full tag", async (t) => {
  const { root, release, snapshot, output } = fixture(t);
  release.assets[1].digest = `sha256:${"a".repeat(64)}`;
  await syncUpstream({ root, writeSnapshot: true });
  assert.deepEqual(output(), snapshot());
  const [changelog, privacy, readme, json] = snapshot();
  assert.deepEqual([changelog, privacy, readme], ["## [2.0.0] - 2026-01-03\n\nNotes", "Privacy", "Read me"]);
  const data = JSON.parse(json);
  assert.equal(data.installer.name, installer);
  assert.equal(data.installer.sha256, "a".repeat(64));
  assert.equal(data.portable.sha256, "b".repeat(64));
  assert.equal(data.publishedAt, release.published_at);
});

test("failed refresh leaves the snapshot alone, ordinary builds use all four fallback files", async (t) => {
  const { root, responses, output, snapshot } = fixture(t);
  const original = snapshot();
  delete responses[`https://raw.githubusercontent.com/${repo}/v2.0.0/README.md`];
  await assert.rejects(syncUpstream({ root, writeSnapshot: true }), /HTTP 404/);
  assert.deepEqual(snapshot(), original);
  await syncUpstream({ root });
  assert.deepEqual(output(), original);
});

test("offline mode never fetches and previews cannot become the committed snapshot", async (t) => {
  const { root, fetch, output, snapshot } = fixture(t);
  const original = snapshot();
  await syncUpstream({ root, offline: true });
  await assert.rejects(syncUpstream({ root, offline: true, writeSnapshot: true }), /--snapshot/);
  await assert.rejects(syncUpstream({ root, local: root, writeSnapshot: true }), /--snapshot/);
  await assert.rejects(syncUpstream({ root, local: root, offline: true }), /Choose either/);
  assert.equal(fetch.mock.callCount(), 0);
  assert.deepEqual(output(), original);
  assert.deepEqual(snapshot(), original);
});

test("incomplete or inconsistent releases cannot replace a working snapshot", async (t) => {
  const { root, release, responses, snapshot } = fixture(t);
  const original = snapshot();
  const refresh = () => syncUpstream({ root, writeSnapshot: true });
  release.draft = true;
  await assert.rejects(refresh(), /stable/);
  release.draft = false;
  release.prerelease = true;
  await assert.rejects(refresh(), /stable/);
  release.prerelease = false;
  const zip = release.assets.splice(2, 1)[0];
  await assert.rejects(refresh(), /portable-x64/);
  release.assets.push(zip);
  zip.digest = `sha256:${"c".repeat(64)}`;
  await assert.rejects(refresh(), /inconsistent SHA-256/);
  delete zip.digest;
  responses[`https://raw.githubusercontent.com/${repo}/v2.0.0/CHANGELOG.md`] = "## [2.0.0] - Unreleased\n\nDraft";
  await assert.rejects(refresh(), /published entry/);
  responses[`${download}/SHA256SUMS`] = `${"a".repeat(64)}  ${installer}\n`;
  await assert.rejects(refresh(), /inconsistent SHA-256/);
  assert.deepEqual(snapshot(), original);
});

test("the installer sidecar must agree with the manifest and identify the correct file", async (t) => {
  const { root, responses, snapshot } = fixture(t);
  const original = snapshot();
  for (const body of [`${"a".repeat(64)}  ${portable}`, "b".repeat(64), "incomplete"]) {
    responses[`${download}/${installer}.sha256`] = body;
    await assert.rejects(syncUpstream({ root, writeSnapshot: true }), /disagrees/);
    assert.deepEqual(snapshot(), original);
  }
});

test("only numbered, dated sections reach the changelog and RSS", () => {
  const notes = releaseNotes([
    "## [Unreleased] - 2026-01-05", "Draft", "## [2.1.0] - Unreleased", "Preview",
    "## [2.0.0] - 2026-01-03", "Public", "## [Other]", "Not a release",
  ].join("\r\n"));
  assert.deepEqual(notes, [{ version: "2.0.0", date: "2026-01-03", markdown: "Public" }]);
});

test("RSS keeps historical notes without linking to missing GitHub releases", () => {
  assert.equal(releaseLink("0.3.0"), "https://komorebi.rusticstack.com/changelog#v0-3-0");
  assert.equal(releaseLink("0.6.0"), "https://komorebi.rusticstack.com/changelog#v0-6-0");
  for (const version of ["0.4.0", "0.5.0", "0.7.0", "1.1.2", "2.0.0"]) {
    assert.equal(releaseLink(version), `https://github.com/${repo}/releases/tag/v${version}`);
  }
});
