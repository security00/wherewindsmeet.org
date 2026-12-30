import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { wardrobe, eventDates, localDeadline } from "../lib/wardrobe.ts";
import { getAvailableLocales, buildLocalizedPath } from "../i18n/routing.mjs";

test("wardrobe routes distinguish playing, tier rewards and chance across all three languages", () => {
  for (const lang of ["en", "de", "vi"]) {
    const things = wardrobe(lang);
    const items = new Map(things.map(row => [row.name, row]));
    assert.equal(items.size, things.length);
    assert.equal(items.get("Steps of Spring").kind, "play");
    assert.deepEqual(items.get("Steps of Spring").route, ["Beyond the Bounds","Azure Cloud Leaves","Boundless Bazaar"]);
    assert.equal(items.get("Twilight Gaze").route.at(-1), "Chorus Corner");
    assert.equal(items.get("Dragon’s Vigil").kind, "draw");
    assert.equal(items.get("Persimmon Bliss").kind, "tier");
    assert.ok(!("end" in items.get("Stalwart Virtue")));
    for (const item of things) assert.equal(new URL(item.href).hostname, "www.wherewindsmeetgame.com");
  }
});

test("unqualified publisher times do not shift with the browser timezone", () => {
  const dates = eventDates("en");
  assert.deepEqual(dates.map(x => x.end), dates.map(x => x.end).sort());
  for (const item of dates.filter(x => !x.instant)) {
    assert.equal(localDeadline(item.end, "en", "America/New_York"), undefined);
  }
  const skin = dates.find(x => x.name.includes("Orion Shift"));
  assert.match(skin.note, /May 25/);
  assert.equal(new Date(skin.instant).toISOString(), "2027-01-06T20:59:59.000Z");
  assert.match(localDeadline(skin.instant, "en", "UTC"), /Jan 6, 2027/);
  assert.match(localDeadline(skin.instant, "en", "Asia/Shanghai"), /Jan 7, 2027/);
  assert.match(localDeadline("2027-03-18T04:59:00+08:00", "de", "Europe/Berlin"), /21:59(?!:00)/);
});

test("Game of Fates has localized entries and an accessible room-size control", () => {
  const path = "/guides/game-of-fates";
  assert.deepEqual(getAvailableLocales(path), ["en","vi","de"]);
  for (const lang of getAvailableLocales(path)) {
    const dir = {en:"(en)",vi:"(vn)",de:"(de)"}[lang];
    const url = buildLocalizedPath(path, lang);
    const source = readFileSync(new URL("../app/" + dir + url + "/page.tsx", import.meta.url), "utf8");
    assert.ok(source.includes('canonicalLanguage: "' + lang + '"'));
  }
  const room = readFileSync(new URL("../components/guides/FatesRoom.tsx", import.meta.url),"utf8");
  assert.match(room, /min="1" max="15"/);
  assert.match(room, /size < 5/);
  assert.match(room, /aria-live="polite"/);
});
