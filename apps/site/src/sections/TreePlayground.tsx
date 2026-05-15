import { useMemo, useState } from "react";
import { visibleTreeItems } from "@interactive-os/keyboard-navigation";

type TreeItem = {
  id: string;
  label: string;
  children?: readonly TreeItem[];
};

const TREE: readonly TreeItem[] = [
  {
    id: "patterns",
    label: "Patterns",
    children: [
      { id: "listbox", label: "Listbox" },
      { id: "tree", label: "Tree" },
    ],
  },
  {
    id: "collections",
    label: "Collections",
    children: [
      { id: "linear", label: "Linear" },
      { id: "grid", label: "Grid" },
      { id: "typeahead", label: "Type-ahead" },
    ],
  },
];

const byId = new Map<string, TreeItem>();
for (const root of TREE) {
  byId.set(root.id, root);
  for (const child of root.children ?? []) byId.set(child.id, child);
}

export const playground = {
  id: "tree",
  order: 3,
  label: "Visible tree order",
  summary: "Depth-first visible ordering for tree widgets, with collapsed descendants omitted.",
  exports: ["visibleTreeItems"],
  sources: [
    "apps/site/src/sections/TreePlayground.tsx",
    "packages/keyboard-navigation/src/tree.ts",
  ],
} as const;

export default function TreePlayground() {
  const [expanded, setExpanded] = useState(() => new Set(["patterns", "collections"]));
  const visible = useMemo(
    () =>
      visibleTreeItems({
        roots: TREE,
        children: (item) => item.children ?? [],
        isExpanded: (item) => expanded.has(item.id),
      }),
    [expanded],
  );

  const toggle = (id: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="panel two-column">
      <div className="tree-demo" role="tree" aria-label="Collection tree">
        {TREE.map((root) => (
          <div key={root.id} className="tree-node">
            <button
              type="button"
              role="treeitem"
              aria-expanded={expanded.has(root.id)}
              onClick={() => toggle(root.id)}
            >
              {expanded.has(root.id) ? "−" : "+"} {root.label}
            </button>
            {expanded.has(root.id) && (
              <div role="group">
                {(root.children ?? []).map((child) => (
                  <div key={child.id} role="treeitem" className="tree-leaf">
                    {child.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="visible-order">
        <span className="eyebrow">Visible output</span>
        <ol>
          {visible.map((item) => (
            <li key={item.id}>
              <code>{item.id}</code>
              <span>{byId.get(item.id)?.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
