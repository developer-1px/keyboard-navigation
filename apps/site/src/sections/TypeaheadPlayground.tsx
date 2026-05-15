import { useState } from "react";
import { findTypeaheadMatch } from "@interactive-os/keyboard-navigation";

const ITEMS = [
  { item: "apple", label: "Apple" },
  { item: "apricot", label: "Apricot" },
  { item: "blueberry", label: "Blueberry" },
  { item: "blackberry", label: "Blackberry" },
  { item: "cherry", label: "Cherry" },
  { item: "coconut", label: "Coconut" },
] as const;

export const playground = {
  id: "typeahead",
  order: 4,
  label: "Type-ahead match",
  summary: "Prefix matching over visible labels while buffer timing stays outside this package.",
  exports: ["findTypeaheadMatch"],
  sources: [
    "apps/site/src/sections/TypeaheadPlayground.tsx",
    "packages/keyboard-navigation/src/typeahead.ts",
  ],
} as const;

export default function TypeaheadPlayground() {
  const [query, setQuery] = useState("bl");
  const match = findTypeaheadMatch(ITEMS, query);

  return (
    <div className="panel">
      <label className="field">
        <span>Query</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div className="typeahead-list" role="listbox" aria-label="Type-ahead candidates">
        {ITEMS.map(({ item, label }) => (
          <div key={item} role="option" aria-selected={item === match} className="option">
            <span>{label}</span>
            <code>{item}</code>
          </div>
        ))}
      </div>
      <div className="result-strip">
        <span className="eyebrow">Matched id</span>
        <strong>{match ?? "No match"}</strong>
      </div>
    </div>
  );
}
