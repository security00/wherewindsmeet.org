"use client";

import { useState } from "react";

type RecordRow = readonly [number: string, guest: string, name: string, occupation: string, killer: string, cause: string];

// Only labels the player already sees on the blank sheet are searchable.
export function matchesGuest(number: string, guest: string, input: string) {
  const query = input.trim().toLowerCase().replace(/^#\s*/, "");
  if (/^\d+$/.test(query)) return Number(query) === Number(number);
  return query.split(/\s+/).every((part) => guest.toLowerCase().includes(part));
}

export function InnRecordLookup({ guests }: { guests: readonly RecordRow[] }) {
  const [query, setQuery] = useState("");
  const matches = guests.filter(([number, guest]) => matchesGuest(number, guest, query));

  return (
    <section id="guest-lookup" aria-labelledby="lookup-title" className="scroll-mt-24 space-y-3">
      <h2 id="lookup-title" className="text-2xl font-semibold">Find a guest without revealing the solution</h2>
      <label className="block text-sm text-slate-300" htmlFor="guest-filter">Sheet number or guest description</label>
      <div className="flex gap-2">
        <input
          id="guest-filter"
          type="search"
          placeholder="007 or Drinking Man"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-slate-600 bg-slate-950 px-3 py-2 text-base focus-visible:outline-emerald-300"
        />
        <button type="button" onClick={() => setQuery("")} className="min-h-11 rounded-lg border border-emerald-600 px-3 text-emerald-200">Show all</button>
      </div>
      <p role="status" className="text-sm text-slate-300">
        {matches.length ? `${matches.length} of ${guests.length} records. Open a row to reveal its answers.` : "No match. Try 1 to 10 or a description such as Patron. Names and answers are hidden from search."}
      </p>
      {/* A new search closes any previously revealed spoilers, even for a matching guest. */}
      <div key={query} className="space-y-2">
        {matches.map(([number, guest, name, occupation, killer, cause]) => (
          <details key={number} id={`guest-${number}`} name="inn-guest" className="scroll-mt-24 rounded-xl border border-slate-700 bg-slate-950/75 open:border-emerald-600">
            <summary className="cursor-pointer p-4 font-semibold text-slate-50">
              <span className="mr-3 inline-block rounded border border-emerald-500/50 bg-emerald-900/30 px-2 font-mono text-emerald-200">{number}</span>{guest}
            </summary>
            <dl className="grid grid-cols-1 gap-2 px-4 pb-4 sm:grid-cols-2">
              {[
                ["Name", name], ["Occupation", occupation], ["Killer", killer], ["Cause of death", cause],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-slate-900 p-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-300">{label}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
            {number === "007" && <p className="px-5 pb-4 text-sm">If your English dropdown shows two entries called Wei, players report that the second Wei works for the bandit.</p>}
            {number === "008" && <p className="px-5 pb-4 text-sm">Use the killer label shown here for the sheet. The follow-up story adds context to this answer.</p>}
          </details>
        ))}
      </div>
    </section>
  );
}
