"use client";
/* eslint-disable @next/next/no-img-element */

import { useId, useMemo, useState } from "react";
import { getCdnBaseUrl } from "@/lib/image-utils";
import NpcImagePreview from "./NpcImagePreview";
import type { NpcImagePreviewUiText } from "./NpcImagePreview";

export type MapPin = {
  name: string;
  x?: number;
  y?: number;
  region?: string;
  area?: string;
  hint?: string;
  image?: string;
};

type Props = {
  pins: MapPin[];
  mapSrc?: string;
  uiText?: Partial<NpcMapUiText>;
  imagePreviewUiText?: Partial<NpcImagePreviewUiText>;
};

export type NpcMapUiText = {
  regionLabel: string;
  allOption: string;
  searchLabel: string;
  searchPlaceholder: string;
  showingPrefix: string;
  showingSuffix: string;
  mapAlt: string;
  closeAriaLabel: string;
  regionPrefix: string;
  areaPrefix: string;
  unknownValue: string;
  portraitAltSuffix: string;
  defaultHint: string;
  loadMap: string;
  hideMap: string;
  mapDisclosure: string;
  selectPrompt: string;
  areaLabel: string;
  more: string;
  reset: string;
  noMatch: string;
};

const DEFAULT_UI_TEXT: NpcMapUiText = {
  regionLabel: "Region",
  allOption: "All",
  searchLabel: "NPC name or place",
  searchPlaceholder: "Search NPC…",
  showingPrefix: "Matches",
  showingSuffix: "records",
  mapAlt: "Dated Where Winds Meet Old Friends map reference",
  closeAriaLabel: "Clear selected NPC",
  regionPrefix: "Region:",
  areaPrefix: "Area:",
  unknownValue: "Unknown",
  portraitAltSuffix: "dated NPC reference image",
  defaultHint: "Verify this record in the current client.",
  loadMap: "Load 2.5 MB map reference",
  hideMap: "Hide map reference",
  mapDisclosure: "The composite map is a dated visual reference. NPC records are not plotted because the imported coordinates have not been calibrated to this image.",
  selectPrompt: "Choose a result to load one portrait.",
  areaLabel: "Area",
  more: "Show more NPCs",
  reset: "Clear filters",
  noMatch: "No matching Old Friends in this snapshot. Try part of a name or clear the filters.",
};

const PAGE_SIZE = 24;
const searchKey = (value: string) => value.trim().toLowerCase().replace(/['’]/g, "");

export default function NpcMapClient({
  pins,
  mapSrc = "/guides/npc-list/map.gif",
  uiText,
  imagePreviewUiText,
}: Props) {
  const resolvedUiText = useMemo(() => ({ ...DEFAULT_UI_TEXT, ...uiText }), [uiText]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("all");
  const [area, setArea] = useState("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<MapPin | null>(null);
  const [showMap, setShowMap] = useState(false);
  const controlId = useId();
  const regionId = `${controlId}-region`;
  const areaId = controlId + "-area";
  const searchId = `${controlId}-search`;

  const regions = useMemo(() => [...new Set(pins.map((pin) => pin.region).filter(Boolean))].sort(), [pins]);
  const regionPins = useMemo(() => region === "all" ? pins : pins.filter((pin) => pin.region === region), [pins, region]);
  const areas = useMemo(() => [...new Set(regionPins.map((pin) => pin.area).filter(Boolean))].sort(), [regionPins]);
  const filteredPins = useMemo(() => {
    const term = searchKey(search);
    return regionPins.filter((pin) =>
      (area === "all" || pin.area === area) &&
      (!term || searchKey([pin.name, pin.region, pin.area].join(" ")).includes(term)),
    );
  }, [regionPins, area, search]);

  const visiblePins = filteredPins.slice(0, limit);

  function resetResults() {
    setSelected(null);
    setLimit(PAGE_SIZE);
  }

  function showAllPlaces(name = "") {
    setRegion("all");
    setArea("all");
    setSearch(name);
    resetResults();
    if (name) setSelected(pins.find((pin) => pin.name === name) ?? null);
  }

  const resolvedMapSrc = useMemo(() => {
    const cdnBase = getCdnBaseUrl();
    const normalizedPath = mapSrc.startsWith("/") ? mapSrc : `/${mapSrc}`;
    return `${cdnBase}${normalizedPath}`;
  }, [mapSrc]);

  return (
    <div id="npc-finder" className="scroll-mt-24 space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <div className="min-w-0 space-y-1.5">
          <label htmlFor={regionId} className="block text-xs font-semibold text-slate-300">
            {resolvedUiText.regionLabel}
          </label>
          <select
            id={regionId}
            className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            value={region}
            onChange={(event) => {
              setRegion(event.target.value);
              setArea("all");
              resetResults();
            }}
          >
            <option value="all">{resolvedUiText.allOption}</option>
            {regions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="min-w-0 space-y-1.5">
          <label htmlFor={areaId} className="block text-xs font-semibold text-slate-300">
            {resolvedUiText.areaLabel}
          </label>
          <select
            id={areaId}
            className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
            value={area}
            onChange={(event) => {
              setArea(event.target.value);
              resetResults();
            }}
          >
            <option value="all">{resolvedUiText.allOption}</option>
            {areas.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
        <div className="min-w-0 space-y-1.5">
          <label htmlFor={searchId} className="block text-xs font-semibold text-slate-300">
            {resolvedUiText.searchLabel}
          </label>
          <input
            id={searchId}
            type="search"
            placeholder={resolvedUiText.searchPlaceholder}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              resetResults();
            }}
            className="min-h-11 w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        {["Zhou Yihang", "Feng Rusong"].map((name) => (
          <button key={name} type="button" onClick={() => showAllPlaces(name)} className="min-h-11 rounded-full border border-teal-400/40 px-3 text-teal-200 hover:bg-teal-400/10">
            {name}
          </button>
        ))}
        <button type="button" onClick={() => showAllPlaces()} className="min-h-11 px-2 text-slate-200 underline underline-offset-4">{resolvedUiText.reset}</button>
      </div>
      <p aria-live="polite" className="text-sm text-slate-300">
        {filteredPins.length ? (
          <>{resolvedUiText.showingPrefix} {filteredPins.length} / {pins.length} {resolvedUiText.showingSuffix}. {resolvedUiText.selectPrompt}</>
        ) : resolvedUiText.noMatch}
      </p>

      <div key={JSON.stringify([region, area, search])} className="grid max-h-72 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePins.map((pin) => (
          <button
            key={pin.name}
            type="button"
            aria-pressed={selected?.name === pin.name}
            onClick={() => setSelected(pin)}
            className="min-h-11 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-left text-sm text-slate-100 transition hover:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 aria-pressed:border-emerald-400 aria-pressed:bg-emerald-500/10"
          >
            <span className="block font-semibold">{pin.name}</span>
            <span className="mt-1 block text-xs text-slate-400">{pin.region || resolvedUiText.unknownValue}{pin.area ? ` · ${pin.area}` : ""}</span>
          </button>
        ))}
        {filteredPins.length > visiblePins.length && (
          <button type="button" onClick={() => setLimit(limit + PAGE_SIZE)} className="col-span-full min-h-11 rounded-xl border border-teal-400/40 px-3 text-sm text-teal-200 hover:bg-teal-400/10">
            {resolvedUiText.more} ({visiblePins.length} / {filteredPins.length})
          </button>
        )}
      </div>

      <div aria-live="polite">
        {selected ? (
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-slate-200">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-50">{selected.name}</h3>
                <p className="mt-1 text-xs text-emerald-100">
                  {resolvedUiText.regionPrefix} {selected.region || resolvedUiText.unknownValue}{" "}
                  {selected.area ? `· ${resolvedUiText.areaPrefix} ${selected.area}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={resolvedUiText.closeAriaLabel}
                className="min-h-11 min-w-11 rounded-lg border border-slate-700 text-slate-300 hover:border-rose-400 hover:text-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-400/60"
              >
                ×
              </button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,280px)_1fr] sm:items-start">
              {selected.image ? (
                <NpcImagePreview
                  src={selected.image}
                  alt={`${selected.name} ${resolvedUiText.portraitAltSuffix}`}
                  thumbnailClassName="h-48"
                  uiText={imagePreviewUiText}
                />
              ) : null}
              <p className="leading-relaxed text-slate-300">{selected.hint || resolvedUiText.defaultHint}</p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
        <p className="text-xs leading-relaxed text-slate-400">{resolvedUiText.mapDisclosure}</p>
        <button
          type="button"
          onClick={() => setShowMap((current) => !current)}
          aria-expanded={showMap}
          className="mt-3 min-h-11 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-100 hover:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/60"
        >
          {showMap ? resolvedUiText.hideMap : resolvedUiText.loadMap}
        </button>
        {showMap ? (
          <div className="mt-4 max-h-[75vh] overflow-auto rounded-xl border border-slate-700 bg-slate-950">
            <img
              src={resolvedMapSrc}
              alt={resolvedUiText.mapAlt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full object-contain"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
