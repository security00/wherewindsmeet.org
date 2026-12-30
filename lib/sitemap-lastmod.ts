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
  revisions.set(prefix + "/tools/interactive-map", "2026-12-30T03:25:29+08:00");
  revisions.set(prefix + "/news", "2026-12-30T01:59:41+08:00");
  revisions.set(prefix + "/guides", "2026-12-30T04:01:39+08:00");
  revisions.set(prefix + "/guides/bosses", "2026-12-30T04:00:20+08:00");
  revisions.set(prefix + "/guides/builds", "2026-12-30T03:56:53+08:00");
  revisions.set(prefix + "/guides/character-creation-codes", "2026-12-30T04:05:10+08:00");
  revisions.set(prefix + "/guides/cosmetics", "2026-12-30T04:04:56+08:00");
  revisions.set(prefix + "/guides/free-outfits", "2026-12-30T04:12:30+08:00");
  revisions.set(prefix + "/guides/game-of-fates", "2026-12-30T04:01:39+08:00");
  revisions.set(prefix + "/guides/jiangnan-hangzhou", "2026-12-30T04:02:18+08:00");
  revisions.set(prefix + "/guides/martial-arts-weapons", "2026-12-30T03:58:00+08:00");
  revisions.set(prefix + "/guides/npc-list", "2026-12-30T03:57:12+08:00");
  revisions.set(prefix + "/guides/patch-notes", "2026-12-30T04:01:39+08:00");
  revisions.set(prefix + "/guides/platforms", "2026-12-30T04:03:29+08:00");
  revisions.set(prefix + "/guides/weapons/spear", "2026-12-30T03:54:28+08:00");
  revisions.set(prefix + "/tools/checklist", "2026-12-30T04:14:49+08:00");
  revisions.set(prefix + "/tools/reset-timer", "2026-12-30T04:12:30+08:00");
}
revisions.set("/de/guides/weapons", "2026-12-30T03:56:10+08:00");
revisions.set("/guides/inn-character-record", "2026-12-30T04:01:37+08:00");
revisions.set("/guides/mount-tai-blizzard", "2026-12-30T04:01:37+08:00");
revisions.set("/guides/weapons", "2026-12-30T04:02:18+08:00");
revisions.set("/vn/guides/weapons", "2026-12-30T03:56:10+08:00");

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
