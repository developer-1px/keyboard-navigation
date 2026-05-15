import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { packageSourcePrefix, siteModel } from "./siteModel.ts";

type SourceTab = {
  filename: string;
  source: string;
};

export function SectionSpec({ sectionId }: { sectionId: string }) {
  const docs = siteModel.docsForSection(sectionId);
  if (docs.length === 0) return null;

  return (
    <div className="section-spec">
      {docs.map((doc) => (
        <div key={doc.name} className="source-doc">
          <code>{doc.name}</code>
          <MarkdownDoc text={doc.text} />
        </div>
      ))}
    </div>
  );
}

export function SourceProjection({ sectionId }: { sectionId: string }) {
  const tabs = useMemo(() => sourcesFor(sectionId), [sectionId]);
  const firstPackageSourceIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.filename.startsWith(packageSourcePrefix)),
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

function sourcesFor(sectionId: string): SourceTab[] {
  return siteModel.sourcesFor(sectionId);
}

function labelFor(filename: string): string {
  return filename.split("/").pop() ?? filename;
}

function MarkdownDoc({ text }: { text: string }) {
  return <>{blocks(text).map((block, index) => renderBlock(block, index))}</>;
}

function blocks(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function renderBlock(block: string, index: number): ReactNode {
  if (block.startsWith("- ")) {
    return (
      <ul key={index}>
        {block.split("\n").map((line) => (
          <li key={line}>{line.replace(/^- /, "")}</li>
        ))}
      </ul>
    );
  }
  return <p key={index}>{block.replace(/\n/g, " ")}</p>;
}
