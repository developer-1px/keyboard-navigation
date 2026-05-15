import { MarkdownDoc } from "./MarkdownDoc.tsx";
import { docsForSection } from "./sourceRegistry.ts";

export function SectionSpec({ sectionId }: { sectionId: string }) {
  const docs = docsForSection(sectionId);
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
