import { REPO_URL, SITE_URL } from "./site.ts";

// Shared by the refresh script and the site. Split before filtering so an undated
// or Unreleased section can never become part of a neighbouring release.
export function releaseNotes(source: string) {
  const entries = [];
  for (const section of source.replace(/\r\n/g, "\n").split(/^## /m).slice(1)) {
    const [heading, ...lines] = section.split("\n");
    const match = /^\[?(\d+\.\d+\.\d+)\]?\s*-\s*(\d{4}-\d{2}-\d{2})$/.exec(heading.trim());
    if (!match) continue;
    const [, version, date] = match;
    const markdown = lines.join("\n").replace(/^\[[^\]]+\]:\s*\S+\s*$/gm, "").trim();
    entries.push({ version, date, markdown });
  }
  return entries;
}

export function releaseId(version: string): string {
  return "v" + version.replace(/\./g, "-");
}

export function releaseLink(version: string): string {
  // These two dated entries have no corresponding tag or GitHub release.
  if (version === "0.3.0" || version === "0.6.0") {
    return `${SITE_URL}/changelog#${releaseId(version)}`;
  }
  return `${REPO_URL}/releases/tag/v${version}`;
}
