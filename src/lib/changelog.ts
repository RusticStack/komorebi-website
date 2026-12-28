import { renderMarkdown } from "./markdown";
import { releaseId, releaseNotes } from "./release-notes";
import { readUpstream } from "./upstream";

// CHANGELOG.md from the Komorebi repository at the latest release tag, in the Keep a Changelog
// format: "## [0.7.0] - 2026-10-23", then "### Added" and so on. "Unreleased" is left out.

export type ReleaseEntry = { version: string; date: string; markdown: string; html: string; id: string };

let cached: ReleaseEntry[] | null = null;

export function releases(): ReleaseEntry[] {
  if (cached) return cached;
  cached = releaseNotes(readUpstream("CHANGELOG.md")).map(({ version, date, markdown }) => {
    const id = releaseId(version);
    // every release has its own "Added" and "Fixed" headings: prefix their ids with the version
    // a link relative to the app repository (docs/GPUI-MIGRATION.md) points at that file on GitHub, at this release's tag
    const html = renderMarkdown(markdown)
      .replace(/ id="/g, ` id="${id}-`)
      .replace(
        / href="(?![a-z][a-z0-9+.-]*:|#|\/)([^"]+)"/gi,
        ` href="https://github.com/RusticStack/komorebi/blob/v${version}/$1"`,
      );
    return { version, date, markdown, html, id };
  });
  return cached;
}
