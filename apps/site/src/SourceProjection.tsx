import { useEffect, useMemo, useState } from "react";
import { sourcesFor } from "./sourceRegistry.ts";

function labelFor(filename: string): string {
  return filename.split("/").pop() ?? filename;
}

export function SourceProjection({ sectionId }: { sectionId: string }) {
  const tabs = useMemo(() => sourcesFor(sectionId), [sectionId]);
  const firstPackageSourceIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.filename.startsWith("packages/keyboard-navigation/src/")),
  );
  const [activeIndex, setActiveIndex] = useState(firstPackageSourceIndex);

  useEffect(() => {
    setActiveIndex(firstPackageSourceIndex);
  }, [firstPackageSourceIndex, sectionId]);

  if (tabs.length === 0) return null;

  const active = tabs[Math.min(activeIndex, tabs.length - 1)]!;
  const lines = active.source.replace(/\n$/, "").split("\n");

  return (
    <details className="source-projection">
      <summary>Source projection</summary>
      <div className="source-tabs" role="tablist" aria-label="Source files">
        {tabs.map((tab, index) => (
          <button
            key={tab.filename}
            type="button"
            role="tab"
            aria-selected={tab === active}
            onClick={() => setActiveIndex(index)}
          >
            {labelFor(tab.filename)}
          </button>
        ))}
        <span className="source-path">{active.filename}</span>
      </div>

      <pre className="source-code">
        <code>
          {lines.map((line, index) => (
            <span key={index} className="source-line">
              <span className="source-ln">{index + 1}</span>
              {line || " "}
            </span>
          ))}
        </code>
      </pre>
    </details>
  );
}
