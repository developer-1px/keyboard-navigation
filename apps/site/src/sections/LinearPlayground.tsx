import { useState } from "react";
import type { KeyboardEvent } from "react";
import { moveLinear } from "@interactive-os/keyboard-navigation";

const ITEMS = ["Inbox", "Assigned", "In review", "Done"];

export const playground = {
  id: "linear",
  order: 1,
  label: "Linear movement",
  summary: "One-dimensional previous, next, first, and last navigation over stable item ids.",
  exports: ["moveLinear"],
  sources: [
    "apps/site/src/sections/LinearPlayground.tsx",
    "packages/keyboard-navigation/src/linear.ts",
  ],
} as const;

export default function LinearPlayground() {
  const [active, setActive] = useState("Assigned");
  const activeIndex = ITEMS.indexOf(active);

  const move = (action: "previous" | "next" | "first" | "last") => {
    setActive((current) => moveLinear(ITEMS, current, action, { wrap: true }) ?? current);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move("next");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move("previous");
    } else if (event.key === "Home") {
      event.preventDefault();
      move("first");
    } else if (event.key === "End") {
      event.preventDefault();
      move("last");
    }
  };

  return (
    <div className="panel">
      <div className="demo-head">
        <span className="eyebrow">Roving target</span>
        <strong>{active}</strong>
      </div>
      <div
        className="listbox"
        role="listbox"
        tabIndex={0}
        aria-activedescendant={`linear-${activeIndex}`}
        onKeyDown={onKeyDown}
      >
        {ITEMS.map((item, index) => (
          <div
            key={item}
            id={`linear-${index}`}
            role="option"
            aria-selected={item === active}
            className="option"
          >
            <span>{item}</span>
            <code>{index}</code>
          </div>
        ))}
      </div>
      <div className="button-row" aria-label="Linear movement controls">
        <button type="button" onClick={() => move("previous")}>Previous</button>
        <button type="button" onClick={() => move("next")}>Next</button>
        <button type="button" onClick={() => move("first")}>First</button>
        <button type="button" onClick={() => move("last")}>Last</button>
      </div>
    </div>
  );
}
