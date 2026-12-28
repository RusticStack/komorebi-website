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
