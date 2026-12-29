import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { transformSync } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const require = createRequire(import.meta.url);

function components(name) {
  const { code } = transformSync(read("components/guides/" + name + ".tsx"), {
    loader: "tsx", jsx: "automatic", format: "cjs", platform: "node",
  });
  const rendered = { exports: {} };
  new Function("module", "require", code)(rendered, require);
  return rendered.exports;
}

const { BellstrikeGuide, BellstrikePractice, SpearPathLink } = components("BellstrikeGuide");
const { WeaponPathUpdates } = components("WeaponPathUpdates");

for (const [language, prefix, plan, label] of [
  ["en", "", "Planned for January 14, 2027", "Light spear"],
  ["de", "/de", "Für den 14. Januar 2027 geplant", "Leichter Speer"],
  ["vi", "/vn", "Dự kiến ngày 14/01/2027", "Khinh thương"],
]) {
  test(language + " guides connect both unlocks to practice and keep the staff preview separate", () => {
    const render = (component) => renderToStaticMarkup(createElement(component, { language }));
    const unlock = render(BellstrikeGuide);
    const practice = render(BellstrikePractice);
    const updates = render(WeaponPathUpdates);
    const spear = render(SpearPathLink);
    const base = prefix + "/guides/";
    const routes = "app/(" + (prefix.slice(1) || "en") + ")" + base;
    const martial = read(routes + "martial-arts-weapons/page.tsx");
    assert.match(martial, /id="dual-spears-announced"/);
    assert.doesNotMatch(martial, /scheduled for the .*November 26/);
    assert.doesNotMatch(read(routes + "weapons/page.tsx"), /weapon\.tier|eight current weapon families/);
    assert.match(read(routes + "weapons/weapon-detail.tsx"), /weaponId === "spear" && <SpearPathLink/);
    assert.ok(read(routes + "builds/page.tsx").includes('<BellstrikePractice language="' + language + '"'));
    assert.ok(unlock.includes(label));
    assert.match(unlock, /Trialedge Spear.*Ding Yuan.*Peakwane Spear.*Fairgrounds - Beast Reverie/);
    assert.match(unlock, /Armament Drill.*(?:December 3|3\. Dezember|3\/12)/);
    assert.match(unlock, /1126update\.html/);
    for (const html of [practice, spear, updates]) {
      assert.ok(html.includes('href="' + base + 'martial-arts-weapons#dual-spears-announced"'));
    }
    assert.ok(unlock.includes('href="' + base + 'builds#dual-spears"'));
    assert.match(practice, /id="dual-spears".*<details.*Golden Edict.*Rainhush Verdict.*<details.*Dragonheart Rush.*Windcalm Plunder/);
    assert.match(practice, /Spear Momentum.*Lethal.*Inner Ways/);
    assert.match(practice, /1125devletter\.html/);
    assert.ok(updates.includes(plan));
    assert.match(updates, /Panlong Staff.*Into the Green.*1216devletter\.html.*news\.xbox\.com/);
    for (const html of [updates, unlock]) {
      assert.match(html, /<svg role="img" aria-label="[^"]+"/);
      assert.doesNotMatch(html, /<iframe|<script/);
    }
  });
}
