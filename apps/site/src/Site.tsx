import packageJson from "../../../packages/keyboard-navigation/package.json?raw";
import readme from "../../../packages/keyboard-navigation/README.md?raw";
import indexSource from "../../../packages/keyboard-navigation/src/index.ts?raw";
import { extractExports } from "@interactive-os/document";
import { playgrounds } from "./playgrounds.ts";
import { SectionSpec, SourceProjection } from "./SsotProjection.tsx";

const publicExports = [...extractExports(indexSource)].sort();
const pkg = JSON.parse(packageJson) as {
  name: string;
  version: string;
  description: string;
  license: string;
  dependencies?: Record<string, string>;
};
const packageDoc = {
  name: pkg.name,
  title: pkg.name.split("/").pop() ?? pkg.name,
  version: pkg.version,
  description: pkg.description,
  license: pkg.license,
  runtimeDeps: Object.keys(pkg.dependencies ?? {}).length,
  publicExports: publicExports.length,
  summary: readme
    .split(/\n\n+/)
    .find((block) => !block.startsWith("#") && !block.startsWith("```"))
    ?.trim() ?? pkg.description,
};

export function Site() {
  return (
    <div className="site">
      <header className="hero">
        <span className="tag">{packageDoc.name} · SSOT documentation</span>
        <h1>{packageDoc.title}</h1>
        <p className="lede">{packageDoc.summary}</p>
        <div className="meta" aria-label="Package metadata">
          <span><b>{packageDoc.runtimeDeps}</b> runtime deps</span>
          <span><b>{packageDoc.publicExports}</b> public exports</span>
          <span><b>{packageDoc.version}</b> version</span>
          <span><b>{packageDoc.license}</b> license</span>
        </div>
      </header>

      <main>
        <section className="overview" aria-labelledby="overview-title">
          <div>
            <h2 id="overview-title">Public surface</h2>
            <p>
              This page is generated from package metadata, README copy, playground
              descriptors, package JSDoc, and raw source files.
            </p>
          </div>
          <div className="export-grid" aria-label="Public exports">
            {publicExports.map((name) => (
              <a key={name} href={`#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                {name}
              </a>
            ))}
          </div>
        </section>

        <nav className="toc" aria-label="Documentation sections">
          {playgrounds.map((playground) => (
            <a key={playground.id} href={`#${playground.id}`}>
              {String(playground.order).padStart(2, "0")} · {playground.label}
            </a>
          ))}
        </nav>

        {playgrounds.map(({ Component, id, label, order, summary }) => (
          <article key={id} id={id} className="playground-section">
            <header className="section-head">
              <span>{String(order).padStart(2, "0")}</span>
              <div>
                <h2>{label}</h2>
                <p>{summary}</p>
              </div>
            </header>
            <SectionSpec sectionId={id} />
            <Component />
            <SourceProjection sectionId={id} />
          </article>
        ))}
      </main>

      <footer className="site-foot">
        <span>{packageDoc.name} · {packageDoc.license}</span>
        <span>{packageDoc.description}</span>
      </footer>
    </div>
  );
}
