import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";

import { LAST_VERIFIED } from "../lib/globalAnnouncements.ts";
import { newsItems } from "../lib/news.ts";
import { sitemapLastModified } from "../lib/sitemap-lastmod.ts";

const sitemapLastModifiedDay = (path, inherited) => {
  const revision = sitemapLastModified(path, inherited);
  return revision instanceof Date ? revision.toISOString().slice(0, 10) : revision;
};

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");

test("sitemap lastmod is chosen per path and is not the max official news date", () => {
  const sitemapSource = read("app/sitemap.ts");
  assert.match(sitemapSource, /sitemapLastModified\(entry\.path, entry\.lastModified\)/);
  assert.match(sitemapSource, /new Date\(PRIOR_SHARED_LAST_MODIFIED\)/);
  assert.doesNotMatch(sitemapSource, /latestNewsDate/);
});

test("October 29 patch notes keep two official stamps and do not invent a clock", () => {
  const item = newsItems.find((row) => row.id === "october-29-version-2-3-patch-notes");
  assert.ok(item);
  assert.equal(item.date, "2026-10-30");
  assert.deepEqual(item.sourcePublications, [
    { publisher: "official-site", date: "2026-10-30" },
    {
      publisher: "steam",
      date: "2026-10-29",
      dateTime: "2026-10-29T16:38:17+08:00",
      timeZone: "Asia/Shanghai",
    },
  ]);
  assert.equal(item.sourcePublications[0].dateTime, undefined);
  assert.match(item.dateLabel ?? "", /2026-10-30/);
  assert.match(item.dateLabel ?? "", /2026-10-29 16:38:17 UTC\+8/);
  assert.doesNotMatch(item.date, /T/);
});

test("the news feed stays in manual array order instead of official-date order", () => {
  const newsPage = read("app/(en)/news/page.tsx");
  assert.match(newsPage, /const sortedNews = newsItems;/);
  assert.doesNotMatch(newsPage, /\.sort\(/);

  const overview = newsItems.findIndex((row) => row.id === "october-15-version-2-3-update-overview");
  const balance = newsItems.findIndex((row) => row.id === "october-15-version-2-3-path-balance");
  assert.ok(overview >= 0 && balance > overview);
  assert.ok(newsItems[balance].date < newsItems[overview].date);
});

test("English news and patch pages separate the Jiangnan revision from the Hutuo archive", () => {
  assert.equal(LAST_VERIFIED, "2026-11-26");
  const newsPage = read("app/(en)/news/page.tsx");
  const patchNotes = read("app/(en)/guides/patch-notes/page.tsx");

  assert.doesNotMatch(newsPage, /latestNewsDate/);
  assert.match(newsPage, /Updated \$\{NEWS_COPY_MODIFIED\}/);
  assert.match(newsPage, /Updated \{NEWS_COPY_MODIFIED\}/);
  assert.match(newsPage, /JIANGNAN_UPDATE_DATE as NEWS_COPY_MODIFIED/);
  assert.match(newsPage, /dateModified: NEWS_COPY_MODIFIED/);
  assert.doesNotMatch(newsPage, /dateModified: LAST_VERIFIED/);
  assert.match(patchNotes, /dateModified: PAGE_MODIFIED/);
  assert.match(patchNotes, /JIANGNAN_UPDATE_DATE as PAGE_MODIFIED/);
});

test("translated and unrelated sitemap lastmods stay on their previous stamps", () => {
  const unchanged = {
    "/guides/qingzhou": "2026-10-28",
    "/guides/penglai": "2026-10-28",
    "/guides/cast-in-currents": "2026-10-28",
    "/guides/spirit-of-the-grove": "2026-10-28",
    "/guides/warehouse": "2026-10-28",
    "/videos": "2026-09-04",
    "/vn/videos": "2026-09-04",
  };

  for (const [path, expected] of Object.entries(unchanged)) {
    assert.equal(sitemapLastModifiedDay(path, expected), expected, path);
  }

  assert.equal(sitemapLastModifiedDay("/de/guides/bosses"), undefined);
  assert.equal(sitemapLastModifiedDay("/vn/guides/bosses"), undefined);
  assert.equal(sitemapLastModifiedDay("/de/guides/free-outfits"), undefined);
  assert.equal(read("lib/news.de.ts").includes('export const latestNewsDate = "2026-10-28"'), true);
  assert.equal(read("lib/news.vi.ts").includes('export const latestNewsDate = "2026-10-28"'), true);
  assert.match(read("app/(de)/de/news/page.tsx"), /dateModified: JIANGNAN_UPDATE_DATE/);
  assert.match(read("app/(vn)/vn/news/page.tsx"), /dateModified: JIANGNAN_UPDATE_DATE/);
});

test("the home revision leaves the tier-list experiment dates unchanged", () => {
  for (const path of ["/guides/tier-list", "/guides/weapons/tier-list"]) {
    assert.equal(sitemapLastModifiedDay(path), "2026-12-02", path);
  }
});

test("UTC+8 code edits after local midnight precede the Dec 29 17:42 UTC check", () => {
  const checked = Date.parse("2026-12-29T17:42:00Z");
  assert.ok(Date.parse("2026-12-30") > checked); // Regression: bare dates become UTC midnight.
  for (const prefix of ["", "/vn", "/de"]) {
    for (const [path, expected] of [
      [prefix + "/guides/codes", "2026-12-29T17:34:36.000Z"],
    ]) {
      const revision = sitemapLastModified(path, "2026-11-26");
      assert.equal(revision.toISOString(), expected, path);
      assert.ok(revision.getTime() <= checked, path);
    }
  }
});

test("unrelated inherited values retain their original time or date-only precision", () => {
  const instant = new Date("2026-12-30T00:10:00+08:00");
  assert.equal(sitemapLastModified("/videos", instant), instant);
  assert.equal(sitemapLastModified("/videos", "2026-09-04"), "2026-09-04");
});

test("the 2026-11-26 refresh dates the pages it rewrote and leaves the 11-06 pages", () => {
  for (const path of ["/guides", "/guides/martial-arts-weapons", "/guides/hutuo"]) {
    assert.equal(sitemapLastModifiedDay(path, "2026-10-28"), "2026-11-26", path);
  }
  for (const path of ["/guides/bosses"]) {
    assert.equal(sitemapLastModifiedDay(path, "2026-10-28"), "2026-11-06", path);
  }
  for (const path of ["/guides/anniversary", "/guides/free-outfits", "/guides/mount-tai-blizzard", "/guides/inn-character-record"]) {
    assert.equal(sitemapLastModifiedDay(path), "2026-11-26");
  }

});

test("the Jiangnan edits retain their exact instants across UTC midnight", () => {
  for (const prefix of ["", "/vn", "/de"]) {
    for (const [path, utc] of [
      [prefix || "/", prefix ? "18:10:46" : "18:03:45"],
      [prefix + "/guides/jiangnan-hangzhou", "19:25:29"],
      [prefix + "/tools/interactive-map", "19:25:29"],
      [prefix + "/news", "17:59:41"],
      [prefix + "/guides/patch-notes", "17:59:41"],
    ]) {
      const revision = sitemapLastModified(path, "2026-10-28");
      assert.equal(revision.toISOString(), "2026-12-29T" + utc + ".000Z", path);
    }
  }
  assert.match(read("components/guides/JiangnanHangzhouGuidePage.tsx"), /dateModified: JIANGNAN_UPDATE_DATE/);
  assert.equal(sitemapLastModified("/vn/guides/reflection-temple"), undefined);
});
