import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const out = resolve(root, "out");

const readOutput = (path) => {
  const target = resolve(out, path);
  assert.equal(existsSync(target), true, `missing generated output: ${target}; run npm run build:static first`);
  return readFileSync(target, "utf8");
};

test("sitemap pages are reachable from home and internal fragments resolve in the exported HTML", () => {
  const urls = [...readOutput("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
  assert.ok(urls.length > 0);
  const ids = new Map();
  const links = new Map();
  const fragments = [];
  for (const url of urls) {
    const file = (url.pathname === "/" ? "index" : url.pathname.slice(1)) + ".html";
    const html = readOutput(file).replace(/<script\b[^>]*>.*?<\/script>/gs, "");
    ids.set(url.pathname, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    const outgoing = new Set();
    links.set(url.pathname, outgoing);
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      const target = new URL(href, url);
      if (target.origin !== url.origin) continue;
      outgoing.add(target.pathname);
      if (target.hash) fragments.push({ from: url.pathname, target });
    }
  }

  const broken = fragments
    .filter(({ target }) => !ids.get(target.pathname)?.has(decodeURIComponent(target.hash.slice(1))))
    .map(({ from, target }) => from + " -> " + target.pathname + target.hash);
  assert.deepEqual(broken, [], "broken section links");
  // Separate clusters of pages can link to each other without a path from home.
  const reachable = new Set(["/"]);
  for (const path of reachable) {
    for (const next of links.get(path) ?? []) reachable.add(next);
  }
  assert.deepEqual([...ids.keys()].filter((path) => !reachable.has(path)), [], "pages unreachable from home");
});

test("the German and Vietnamese guide directories link to their own Hangzhou guide", () => {
  for (const locale of ["de", "vn"]) {
    const html = readOutput(locale + "/guides.html");
    const main = html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] ?? "";
    assert.ok(main.includes('href="/' + locale + '/guides/jiangnan-hangzhou"'), locale);
  }
});

test("generated sitemap excludes locale variants that have no reviewed translation", () => {
  const sitemap = readOutput("sitemap.xml");
  for (const locale of ["de", "vn"]) {
    assert.doesNotMatch(sitemap, new RegExp(`/${locale}/guides/imperial-decree`));
    assert.doesNotMatch(sitemap, new RegExp(`/${locale}/guides/travel-permit`));
  }
  assert.doesNotMatch(sitemap, /\/vn\/guides\/one-leaf-one-life/);
  assert.doesNotMatch(sitemap, /\/vn\/guides\/unholy-prophecy/);
});

test("generated hreflang advertises only real translations", () => {
  const englishOnly = readOutput("guides/imperial-decree.html");
  assert.match(englishOnly, /hrefLang\\?"?:\\?"en-US/);
  assert.doesNotMatch(englishOnly, /hrefLang\\?"?:\\?"de-DE/);
  assert.doesNotMatch(englishOnly, /hrefLang\\?"?:\\?"vi-VN/);

  const translated = readOutput("guides/bosses.html");
  assert.match(translated, /hrefLang\\?"?:\\?"de-DE/);
  assert.match(translated, /hrefLang\\?"?:\\?"vi-VN/);
});

test("the homepage describes the guide hub and the tier list labels its evidence separately", () => {
  const home = readOutput("index.html");
  const title = home.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  assert.match(title, /Where Winds Meet Guides/);
  assert.doesNotMatch(title, /codes/i);
  assert.match(home, /href="\/guides\/codes"/);
  const tier = readOutput("guides/tier-list.html");
  assert.match(tier, /1113PathBalance\.html/);
  assert.match(tier, /Version 2\.1 weapon-family comparison/);
});

test("exported codes lastmods preserve the actual UTC+8 edit instants", () => {
  const sitemap = readOutput("sitemap.xml");
  const checked = Date.parse("2026-12-29T17:42:00Z");
  for (const prefix of ["", "/vn", "/de"]) {
    for (const [path, expected] of [
      [prefix + "/guides/codes", "2026-12-29T17:34:36.000Z"],
    ]) {
      const entry = sitemap.split(`<loc>https://wherewindsmeet.org${path}</loc>`)[1]?.split("</url>")[0];
      const stamp = entry?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
      assert.equal(stamp, expected, path);
      assert.ok(Date.parse(stamp) <= checked, path);
    }
  }
});

test("each codes guide is indexable and links directly to the redemption steps", () => {
  const sitemap = readOutput("sitemap.xml");
  for (const prefix of ["", "/vn", "/de"]) {
    const path = `${prefix}/guides/codes`;
    const url = `https://wherewindsmeet.org${path}`;
    const html = readOutput(path.slice(1) + ".html").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), path);
    assert.ok(html.includes(`rel="canonical" href="${url}"`), path);
    assert.doesNotMatch(html, /<meta[^>]+noindex/i, path);
    const section = (id) => html.split('id="' + id + '"')[1]?.split("</section>")[0] ?? "";
    assert.match(section("anniversary-code"), /href="#how-to-redeem"/, path);
    assert.match(section("how-to-redeem"), /<ol\b/, path);
    const mainHtml = html.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] ?? "";
    assert.doesNotMatch(mainHtml, /example (active|limited|compensation) code|ví dụ mã|beispielcode|freshness/i, path);
    assert.match(section("anniversary-code"), /1113HUTUOGO/);
    assert.match(section("anniversary-code"), /2117934891497029783/);
    assert.match(section("anniversary-code"), /2026-11-04/);
    assert.match(section("anniversary-code"), /2027-01-01/);
    const reports = section("reported-codes");
    assert.match(reports, /steamcommunity\.com\/app\/3564740\/discussions/);
    const [recent, history] = reports.split("<details");
    assert.match(recent, /JIANGNAN25/);
    assert.doesNotMatch(recent, /PALACEGO|PALACE0528/);
    assert.match(history, /PALACEGO/);
    assert.match(history, /PALACE0528/);
    for (const list of [recent, history]) {
      const rows = [...list.matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)];
      assert.ok(rows.length > 0, path);
      for (const [, row] of rows) {
        assert.match(row, /<code\b[^>]*>[^<]+<\/code>/, path);
        assert.match(row, /<a [^>]*href="https:\/\/[^"]+"[^>]*>.*<time dateTime="\d{4}-\d{2}-\d{2}"/is, path);
      }
    }
    for (const topic of ["character-creation-codes", "free-outfits", "cosmetics"]) {
      assert.ok(mainHtml.includes('href="' + prefix + '/guides/' + topic + '"'), path + " -> " + topic);
    }
    if (prefix === "/vn") {
      assert.match(mainHtml, /Hướng dẫn liên quan/);
      assert.match(recent, /Chưa xác minh trong game/);
      assert.doesNotMatch(mainHtml, /Import mã|Partner creator|Outfit và cosmetics/);
    }
    if (prefix) {
      for (const source of ["", "/guides", "/news", "/guides/free-outfits", "/guides/character-creation-codes", "/tools/reset-timer"]) {
        const page = readOutput(prefix.slice(1) + source + ".html");
        const main = page.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] ?? "";
        assert.ok(main.includes('href="' + path + '"'), prefix + source);
        assert.doesNotMatch(main, /<a\b[^>]*href="\/guides\/codes"/, prefix + source);
      }
    }
  }
});

test("Jiangnan guides serve their own diagram, global sources and localized navigation", () => {
  const sitemap = readOutput("sitemap.xml");
  for (const [prefix, suffix, label] of [["", "", "Not to scale"], ["/de", "-de", "Nicht maßstabsgetreu"], ["/vn", "-vi", "Không theo tỷ lệ"]]) {
    const guide = prefix + "/guides/jiangnan-hangzhou";
    const diagram = "/guides/jiangnan-hangzhou/landmarks" + suffix + ".svg";
    const html = (path) => readOutput((path.slice(1) || "index") + ".html").replace(/<script\b[^>]*>.*?<\/script>/gs, "");
    const page = html(guide);
    assert.ok(readOutput(diagram.slice(1)).includes(label));
    assert.ok(page.includes('src="' + diagram + '"'), guide);
    assert.ok(page.includes(label));
    assert.match(page, /alt="[^"]+Spring Breeze Lane[^"]+Chen Manor/);
    assert.doesNotMatch(page, /hero-(640|960|1440)\.webp|Global release watch|Global unannounced/i);
    for (const path of [guide, prefix + "/tools/interactive-map"]) {
      const surface = html(path);
      assert.ok(surface.includes('data-hangzhou="sketch"'), path);
      assert.ok(surface.includes('src="' + diagram + '"') && surface.includes(label), path);
      assert.ok(surface.includes("https://www.youtube.com/watch?v=usQLGxswDps"), path);
      assert.ok(surface.includes("The Hidden Gaming Lair"), path);
      const route = prefix === "/vn" ? "/vi/maps/Trung%20Nguy%C3%AAn" : prefix === "/de" ? "/de/maps/Zentralebene" : "/maps/Central%20Plain";
      assert.ok(surface.includes("https://wherewindsmeet.th.gl" + route + "?region=region_100501"), path);
      assert.doesNotMatch(surface, /<iframe\b/i, path);
      assert.ok(surface.includes("https://www.wherewindsmeetgame.com/map/en/"), path);
    }
    for (const term of ["For Whom Does He Return", "A View Once Known", "Blood and Silk", "Jiangnan1225.html", "1229devletter.html"]) {
      assert.ok(page.includes(term), term);
    }
    for (const path of [prefix || "/", prefix + "/guides", prefix + "/tools/interactive-map", prefix + "/news", prefix + "/guides/patch-notes"]) {
      assert.ok(html(path).includes('href="' + guide), path);
    }
    for (const path of [prefix || "/", guide, prefix + "/tools/interactive-map", prefix + "/news", prefix + "/guides/patch-notes"]) {
      const url = "https://wherewindsmeet.org" + path;
      const content = html(path);
      const canonical = content.match(/rel="canonical" href="([^"]+)"/)?.[1];
      assert.ok(canonical, path);
      assert.equal(new URL(canonical).href, url, path);
      assert.doesNotMatch(content, /<meta[^>]+noindex/i);
      const entry = sitemap.split("<loc>" + url + "</loc>")[1]?.split("</url>")[0];
      const stamp = entry?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
      const mapPage = path.endsWith("/tools/interactive-map");
      const home = prefix ? "18:10:46" : "18:03:45";
      const expected = mapPage ? "19:25:29"
        : path === guide ? "20:02:18"
        : path.endsWith("/guides/patch-notes") ? "20:01:39"
        : path === (prefix || "/") ? home : "17:59:41";
      assert.equal(stamp, "2026-12-29T" + expected + ".000Z", path);
      assert.ok(Date.parse(stamp) <= Date.now(), path);
    }
    const patch = html(prefix + "/guides/patch-notes");
    assert.match(patch, /id="game-of-fates"/);
    assert.match(patch, /The Mystery on the Board/);
    assert.match(patch, /BlossomsinBloomPatchNotes\.html/);
    assert.match(html(prefix + "/news"), /1229devletter\.html/);
  }
});
