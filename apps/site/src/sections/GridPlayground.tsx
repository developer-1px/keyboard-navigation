import { useState } from "react";
import type { KeyboardEvent } from "react";
import { moveGrid } from "@interactive-os/keyboard-navigation";

const ROWS = [
  ["A1", "A2", "A3", "A4"],
  ["B1", "B2", "B3"],
  ["C1", "C2", "C3", "C4"],
] as const;

type GridAction = "left" | "right" | "up" | "down" | "rowStart" | "rowEnd" | "gridStart" | "gridEnd";

export const playground = {
  id: "grid",
  order: 2,
  label: "Grid movement",
  summary: "Two-dimensional grid navigation that clamps ragged rows instead of inventing cells.",
  exports: ["moveGrid"],
  sources: [
    "apps/site/src/sections/GridPlayground.tsx",
    "packages/keyboard-navigation/src/grid.ts",
  ],
} as const;

export default function GridPlayground() {
  const [active, setActive] = useState("B2");

  const move = (action: GridAction) => {
    setActive((current) => moveGrid(ROWS, current, action) ?? current);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const actionByKey: Record<string, GridAction | undefined> = {
      ArrowLeft: "left",
      ArrowRight: "right",
      ArrowUp: "up",
      ArrowDown: "down",
      Home: event.ctrlKey || event.metaKey ? "gridStart" : "rowStart",
      End: event.ctrlKey || event.metaKey ? "gridEnd" : "rowEnd",
    };
    const action = actionByKey[event.key];
    if (!action) return;
    event.preventDefault();
    move(action);
  };

  return (
    <div className="panel">
      <div className="demo-head">
        <span className="eyebrow">Active cell</span>
        <strong>{active}</strong>
      </div>
      <div className="grid-demo" role="grid" tabIndex={0} onKeyDown={onKeyDown}>
        {ROWS.map((row, rowIndex) => (
          <div key={row.join("-")} role="row" className="grid-row">
            {row.map((cell, columnIndex) => (
              <button
                key={cell}
                type="button"
                role="gridcell"
                aria-selected={cell === active}
                onClick={() => setActive(cell)}
                style={{ gridColumn: columnIndex + 1 }}
              >
                <span>{cell}</span>
                <small>{rowIndex},{columnIndex}</small>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="button-row" aria-label="Grid movement controls">
        <button type="button" onClick={() => move("up")}>Up</button>
        <button type="button" onClick={() => move("down")}>Down</button>
        <button type="button" onClick={() => move("left")}>Left</button>
        <button type="button" onClick={() => move("right")}>Right</button>
      </div>
    </div>
  );
}
