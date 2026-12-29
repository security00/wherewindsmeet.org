import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { transformSync } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const render = (component, props) => renderToStaticMarkup(createElement(component, props));

function guide(name) {
  const { code } = transformSync(read("components/guides/" + name + ".tsx"), {
    loader: "tsx", jsx: "automatic", format: "cjs", platform: "node",
  });
  const compiled = { exports: {} };
  new Function("module", "require", code)(compiled, require);
  return compiled.exports;
}

const { SteamSpace, AccountRoutes } = guide("PlatformSetup");
const { CharacterImportPicker } = guide("CharacterImportPicker");
const { InnRecordLookup, matchesGuest } = guide("InnRecordLookup");

for (const [language, prefix, storage, mobile, reward] of [
  ["en", "", "Recommended", "Mobile", "Redeem rewards"],
  ["de", "/de", "Empfohlen", "Mobilgeräte", "Code einlösen"],
  ["vi", "/vn", "Khuyến nghị", "Điện thoại", "Đổi mã nhận quà"],
]) {
  test(language + " setup shows the four platform paths and dated storage sources", () => {
    const routes = render(AccountRoutes, { language, xboxFaq: "https://www.wherewindsmeetgame.com/news/official/607XBOX2.html" });
    assert.equal((routes.match(/<summary/g) ?? []).length, 4);
    assert.ok(routes.includes(mobile));
    assert.match(routes, /Settings → Other → User Center → Link Account/);
    for (const page of ["607XBOX2.html", "MobileFAQ.html", "GlobalLaunch/CrossPlatform.html"]) {
      assert.ok(routes.includes(page));
    }

    const chart = render(SteamSpace, { language, steam: "https://store.steampowered.com/app/3564740/Where_Winds_Meet/" });
    assert.ok(chart.includes(storage));
    assert.match(chart, /130 GB.*width:65%.*200 GB.*width:100%/);
    assert.match(chart, /FriendsFromAfarPatchNotes.html.*2026-10-15/);
    assert.match(chart, /anniversaryletter.html.*2026-11-14/);
  });

  test(language + " appearance choices link to a credited gallery and a separate rewards page", () => {
    const redeemHref = prefix + "/guides/codes";
    const page = render(CharacterImportPicker, { language, redeemHref });
    assert.ok(page.includes(reward));
    assert.ok(page.includes('href="' + redeemHref + '"'));
    assert.match(page, /#import-steps/);
    assert.match(page, /#appearance-navigation/);
    assert.match(page, /pcgamer\.com.*#best-character-codes-for-where-winds-meet-3/);
    assert.doesNotMatch(page, /<iframe|<img|<code/);
  });
}

test("inn search matches exact sheet numbers and partial descriptions without searching revealed fields", () => {
  for (const query of ["007", "7", "# 007", "  drink ", "man drinking", ""]) {
    assert.ok(matchesGuest("007", "Drinking Man", query), query);
  }
  assert.ok(!matchesGuest("010", "Drunken Patron", "1"));
  assert.ok(!matchesGuest("007", "Drinking Man", "Wei Ang"));
  assert.ok(!matchesGuest("007", "Drinking Man", "poison"));
  assert.ok(matchesGuest("010", "Drunken Patron", "10"));
});

test("inn records render as closed disclosures and the campaign links to the separate answer page", () => {
  const inn = read("app/(en)/guides/inn-character-record/page.tsx");
  const campaign = read("app/(en)/guides/mount-tai-blizzard/page.tsx");
  const rows = [...inn.matchAll(/^  (\["\d{3}".*\]),$/gm)].map((match) => JSON.parse(match[1]));
  assert.equal(rows.length, 10);
  const html = render(InnRecordLookup, { guests: rows });
  assert.equal((html.match(/<details /g) ?? []).length, 10);
  assert.equal((html.match(/<dd\b[^>]*>/g) ?? []).length, 40);
  assert.doesNotMatch(html, /<details[^>]*\sopen(=|\s|>)/);
  for (const [id, guest, name] of rows) {
    assert.ok(html.includes('id="guest-' + id + '"'));
    assert.ok(html.includes(guest));
    assert.ok(!campaign.includes(name));
  }
  assert.match(campaign, /href="\/guides\/inn-character-record"/);
  assert.match(inn, /href="\/guides\/mount-tai-blizzard#investigation"/);
  assert.match(campaign, /id="investigation"/);
  assert.match(inn, /start=\{2782\}/);
});
