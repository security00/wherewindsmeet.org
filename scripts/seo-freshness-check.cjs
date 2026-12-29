'use strict';
/* eslint-disable @typescript-eslint/no-require-imports */

const { existsSync, readFileSync, readdirSync, statSync } = require("node:fs");
const { extname, join, relative } = require("node:path");

const ROOTS_TO_SCAN = ["app", "lib"];
const TEXT_EXTENSIONS = new Set([".ts", ".tsx"]);
const REQUIRED_CORE_PATHS = ["/", "/news", "/guides/patch-notes", "/guides/codes"];
const REQUIRED_LATEST_VERSION = "Version 2.5.2";

const staleRules = [
  { pattern: /Quick picks \(May 2026 refresh\)/i, reason: "homepage still advertises May 2026 refresh" },
  { pattern: /Version 1\.6 \/ May updates/i, reason: "homepage still labels 1.6 as the latest update" },
  { pattern: /May 2026 active codes/i, reason: "codes CTA is still month-locked to May 2026" },
  { pattern: /Where Winds Meet Codes May 2026/i, reason: "codes metadata/H1 is still month-locked" },
  { pattern: /Updated May 14, 2026/i, reason: "patch notes still use the old May 14 check date" },
  { pattern: /Patch Notes May 2026 & Roadmap/i, reason: "patch notes metadata is still May 2026 focused" },
  { pattern: /Version 1\.6 \/ Flows of Dreams are summarized here/i, reason: "news page still treats 1.6 as the current trail" },
  { pattern: /Version 2\.0 <span[^>]*>Guides Hub/i, reason: "homepage still presents Version 2.0 as the current guide hub" },
  { pattern: /Version 1\.7 \/ The Imperial Palace Part 2/i, reason: "localized homepage fallback still presents Version 1.7 as current" },
  { pattern: /Fresh Where Winds Meet videos for Version 1\.7/i, reason: "videos page still presents Version 1.7 as fresh" },
  { pattern: /Version 1\.7 boss and dungeon guide hub/i, reason: "boss hub still presents Version 1.7 as current" },
  { pattern: /Updated for Launch/i, reason: "beginner guide still carries a launch-era freshness badge" },
  { pattern: /Mistveil City is currently time-gated/i, reason: "Mistveil page still presents an elapsed January gate as current" },
  { pattern: /August 21 developer letter is the newest official anchor/i, reason: "news page still treats the August 21 letter as newest" },
];

const staleScanTargets = [
  "app/(en)/page.tsx",
  "app/(vn)/vn/page.tsx",
  "app/(de)/de/page.tsx",
  "app/(en)/news/page.tsx",
  "app/(vn)/vn/news/page.tsx",
  "app/(de)/de/news/page.tsx",
  "app/(en)/guides/codes/page.tsx",
  "app/(vn)/vn/guides/codes/page.tsx",
  "app/(de)/de/guides/codes/page.tsx",
  "app/(en)/guides/patch-notes/page.tsx",
  "components/HomeMainKeywordSections.tsx",
  "app/(en)/videos/page.tsx",
  "app/(en)/guides/bosses/page.tsx",
  "app/(en)/guides/new-players/page.tsx",
  "app/(en)/guides/mistveil-city/page.tsx",
];

function walkFiles(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(path, files);
    } else if (TEXT_EXTENSIONS.has(extname(path))) {
      files.push(path);
    }
  }
  return files;
}

function routeFromHtmlPath(filePath) {
  const rel = relative("out", filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return `/${rel.slice(0, -"/index.html".length)}`;
  return `/${rel.slice(0, -".html".length)}`;
}

function collectHtmlPages(dir = "out", pages = []) {
  if (!existsSync(dir)) return pages;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlPages(path, pages);
    } else if (entry.name.endsWith(".html")) {
      pages.push({ route: routeFromHtmlPath(path), path });
    }
  }
  return pages;
}

async function checkFreshnessRegistry(errors) {
  const registryPath = "lib/contentFreshness.json";
  if (!existsSync(registryPath)) {
    errors.push("Missing lib/contentFreshness.json");
    return;
  }

  const entries = JSON.parse(readFileSync(registryPath, "utf8"));
  const byPath = new Map(entries.map((entry) => [entry.basePath, entry]));
  const { getAvailableLocales } = await import("../i18n/routing.mjs");

  for (const entry of entries) {
    const actualLanguages = Array.isArray(entry.languages) ? [...new Set(entry.languages)].sort() : [];
    const expectedLanguages = getAvailableLocales(entry.basePath).sort();
    if (actualLanguages.join(",") !== expectedLanguages.join(",")) {
      errors.push(
        `Freshness registry for ${entry.basePath} covers ${actualLanguages.join("/") || "no languages"}; positive locale manifest expects ${expectedLanguages.join("/")}`,
      );
    }
  }

  // Derive a dynamic freshness anchor from the core entries themselves.
  // This removes the need to manually bump a hardcoded date in the checker every patch.
  // /guides/codes is rechecked on its own cadence and may lead the other core pages.
  // It still must not lag those pages by more than DRIFT_DAYS. A codes-only date bump
  // must not become the anchor that marks /, /news, and /guides/patch-notes stale.
  const coreEntries = REQUIRED_CORE_PATHS.map((p) => byPath.get(p)).filter(Boolean);
  const nonCodesDates = coreEntries
    .filter((entry) => entry.basePath !== "/guides/codes")
    .map((entry) => entry.lastChecked)
    .filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d));
  const maxCoreDate = nonCodesDates.length ? nonCodesDates.sort().reverse()[0] : null;

  // Acceptable drift: each core page should stay within ~4 days of the newest non-codes core page.
  const DRIFT_DAYS = 4;

  function isStaleComparedToAnchor(dateStr, anchor) {
    if (!dateStr || !anchor) return true;
    const d = new Date(dateStr);
    const a = new Date(anchor);
    if (isNaN(d) || isNaN(a)) return true;
    const diffDays = Math.floor((a - d) / (1000 * 60 * 60 * 24));
    return diffDays > DRIFT_DAYS;
  }

  for (const basePath of REQUIRED_CORE_PATHS) {
    const entry = byPath.get(basePath);
    if (!entry) {
      errors.push(`Freshness registry missing core path: ${basePath}`);
      continue;
    }
    const expectedVersion = basePath === "/guides/codes" ? "Version 2.4" : REQUIRED_LATEST_VERSION;
    if (!entry.gameVersion.includes(expectedVersion)) {
      errors.push(`Freshness registry for ${basePath} is not on ${expectedVersion}`);
    }
    if (!entry.lastChecked) {
      errors.push(`Freshness registry for ${basePath} has missing lastChecked`);
    } else if (maxCoreDate && isStaleComparedToAnchor(entry.lastChecked, maxCoreDate)) {
      errors.push(`Freshness registry for ${basePath} has stale lastChecked: ${entry.lastChecked} (anchor from other core entries is ${maxCoreDate}, drift > ${DRIFT_DAYS} days)`);
    }
    if (!Array.isArray(entry.sourceUrls) || entry.sourceUrls.length === 0) {
      errors.push(`Freshness registry for ${basePath} needs at least one source URL`);
    }
  }
}

function checkStalePhrases(errors) {
  const files = staleScanTargets.filter((file) => existsSync(file));
  for (const file of files) {
    const source = readFileSync(file, "utf8");
    for (const rule of staleRules) {
      if (rule.pattern.test(source)) {
        errors.push(`${file}: ${rule.reason}`);
      }
    }
  }
}

function checkSitemapCoverage(errors) {
  const sitemapPath = "out/sitemap.xml";
  if (!existsSync("out") || !existsSync(sitemapPath)) {
    return;
  }

  const sitemap = readFileSync(sitemapPath, "utf8");
  const sitemapRoutes = new Set(
    [...sitemap.matchAll(/<loc>https:\/\/wherewindsmeet\.org(.*?)<\/loc>/g)].map((match) => match[1] || "/"),
  );
  const ignored = new Set(["/_not-found", "/404", "/500"]);
  const missing = collectHtmlPages()
    .filter(({ route }) => !ignored.has(route))
    .filter(({ path }) => !/<meta name="robots" content="[^"]*\bnoindex\b/i.test(readFileSync(path, "utf8")))
    .map(({ route }) => route)
    .filter((route) => !sitemapRoutes.has(route));

  if (missing.length) {
    errors.push(`Sitemap missing generated routes: ${missing.slice(0, 20).join(", ")}${missing.length > 20 ? " ..." : ""}`);
  }
}

function checkRedirectRisk(errors) {
  const redirectsPath = "public/_redirects";
  if (!existsSync(redirectsPath)) return;
  const redirects = readFileSync(redirectsPath, "utf8");
  if (/^\/vn\/guides\/\*\s+\/vn\/guides\s+301/m.test(redirects)) {
    errors.push("public/_redirects still has risky /vn/guides/* catch-all redirect");
  }
}

async function main() {
  const errors = [];
  await checkFreshnessRegistry(errors);
  checkStalePhrases(errors);
  checkSitemapCoverage(errors);
  checkRedirectRisk(errors);

  if (errors.length) {
    console.error(`SEO freshness check failed (${errors.length} issues):`);
    for (const error of errors) console.error(` - ${error}`);
    process.exit(1);
  }

  const scannedFiles = ROOTS_TO_SCAN.flatMap((root) => walkFiles(root)).length;
  const outNote = existsSync("out") && statSync("out").isDirectory() ? "sitemap checked" : "no out/ build found";
  console.log(`SEO freshness check OK (${scannedFiles} source files available, ${outNote}).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
