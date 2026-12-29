import { LAST_VERIFIED } from "./globalAnnouncements.ts";

/**
 * Lastmod already published for routes the 2026-11-06 English batch did not revise.
 * Fixed so an official news-item date cannot move unrelated, historical, or translated URLs.
 */
export const PRIOR_SHARED_LAST_MODIFIED = "2026-10-28";

/** English routes whose copy was revised on 2026-11-06. Not an official patch clock. */
export const ENGLISH_BATCH_REVISED_PATHS = [
  "/news",
  "/guides",
  "/guides/patch-notes",
  "/guides/bosses",
  "/guides/martial-arts-weapons",
  "/guides/free-outfits",
  "/guides/jiangnan-hangzhou",
  "/guides/mount-tai-blizzard",
  "/guides/hutuo",
  "/guides/anniversary",
] as const;

const revised = new Set<string>(ENGLISH_BATCH_REVISED_PATHS);

/** 2026-11-13 window pages moved onto the 2026-11-26 landing list below. */
const WINDOW_PAGE_PATHS = new Set<string>([]);
const WINDOW_PAGE_MODIFIED = "2026-11-13";

/**
 * The bosses page retains its own November edit date.
 */
const NOVEMBER_06_FROZEN = new Set<string>(["/guides/bosses"]);
const NOVEMBER_06 = "2026-11-06";

const NOVEMBER_26_PATHS = new Set([
  "/guides",
  "/guides/hutuo",
  "/guides/martial-arts-weapons",
  "/guides/inn-character-record", "/guides/npc-list", "/guides/mount-tai-blizzard",
  "/guides/free-outfits", "/guides/anniversary", "/guides/cosmetics", "/guides/flicker-of-faces",
]);

// Actual editorial changes, recorded to the second in UTC+8. Only the
// shared pages below received the same content change across all locales.
const revisions = new Map<string, string>([
  ["/", "2026-12-30T02:03:45+08:00"],
  ["/de", "2026-12-30T02:10:46+08:00"],
  ["/vn", "2026-12-30T02:10:46+08:00"],
  ["/guides/reflection-temple", "2026-12-30T02:11:02+08:00"],
]);
for (const prefix of ["", "/de", "/vn"]) {
  revisions.set(prefix + "/guides/codes", "2026-12-30T01:34:36+08:00");
  revisions.set(prefix + "/guides/jiangnan-hangzhou", "2026-12-30T02:10:46+08:00");
  revisions.set(prefix + "/tools/interactive-map", "2026-12-30T02:01:30+08:00");
  revisions.set(prefix + "/news", "2026-12-30T01:59:41+08:00");
  revisions.set(prefix + "/guides/patch-notes", "2026-12-30T01:59:41+08:00");
}

// Preserve the previously published UTC stamps on older batches.
function historicalRevisionDay(path: string): string | undefined {
  if (path === "/guides/tier-list" || path === "/guides/weapons/tier-list") return "2026-12-02";
  if (NOVEMBER_26_PATHS.has(path)) return "2026-11-26";
  if (NOVEMBER_06_FROZEN.has(path)) return NOVEMBER_06;
  if (WINDOW_PAGE_PATHS.has(path)) return WINDOW_PAGE_MODIFIED;
  if (revised.has(path)) return LAST_VERIFIED;
  return undefined;
}

// These edits were recorded in UTC+8. Keep their offset so a revision
// before 08:00 local time still falls on the preceding UTC day.
export function sitemapLastModified(path: string, inherited?: string | Date): string | Date | undefined {
  const instant = revisions.get(path);
  if (instant) return new Date(instant);
  const day = historicalRevisionDay(path);
  return day ? new Date(day) : inherited;
}
