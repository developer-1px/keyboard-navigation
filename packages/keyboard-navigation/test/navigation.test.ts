import assert from "node:assert/strict";
import test from "node:test";
import {
  findTypeaheadMatch,
  moveGrid,
  moveLinear,
  visibleTreeItems,
} from "../src/index.ts";

test("moveLinear follows APG previous/next/first/last movement", () => {
  const items = ["a", "b", "c"];
  assert.equal(moveLinear(items, "b", "next"), "c");
  assert.equal(moveLinear(items, "b", "previous"), "a");
  assert.equal(moveLinear(items, "b", "first"), "a");
  assert.equal(moveLinear(items, "b", "last"), "c");
});

test("moveLinear can wrap collection boundaries", () => {
  const items = ["a", "b", "c"];
  assert.equal(moveLinear(items, "c", "next"), null);
  assert.equal(moveLinear(items, "c", "next", { wrap: true }), "a");
  assert.equal(moveLinear(items, "a", "previous", { wrap: true }), "c");
});

test("visibleTreeItems returns expanded depth-first order", () => {
  const children = new Map<string, string[]>([
    ["a", ["a1", "a2"]],
    ["b", ["b1"]],
  ]);
  const expanded = new Set(["a"]);
  assert.deepEqual(
    visibleTreeItems({
      roots: ["a", "b"],
      children: (id) => children.get(id) ?? [],
      isExpanded: (id) => expanded.has(id),
    }),
    ["a", "a1", "a2", "b"],
  );
});

test("moveGrid moves inside ragged rows", () => {
  const rows = [
    ["a1", "a2", "a3"],
    ["b1", "b2"],
    ["c1", "c2", "c3"],
  ];
  assert.equal(moveGrid(rows, "a2", "down"), "b2");
  assert.equal(moveGrid(rows, "a3", "down"), "b2");
  assert.equal(moveGrid(rows, "b2", "up"), "a2");
  assert.equal(moveGrid(rows, "b2", "gridEnd"), "c3");
});

test("findTypeaheadMatch matches visible item labels by prefix", () => {
  assert.equal(
    findTypeaheadMatch([
      { item: "a", label: "Alpha" },
      { item: "b", label: "Beta" },
    ], "be"),
    "b",
  );
});
