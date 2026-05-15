import { playgrounds } from "./playgrounds.ts";
import { docFor } from "@interactive-os/document";

const sectionSources = import.meta.glob("./sections/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
});

const packageSources = import.meta.glob("../../../packages/keyboard-navigation/src/*.ts", {
  query: "?raw",
  import: "default",
  eager: true,
});

export type SourceTab = {
  filename: string;
  source: string;
};

export type SourceDoc = {
  name: string;
  text: string;
};

const sourceMap = new Map<string, string>();
const packageSourcePrefix = "packages/keyboard-navigation/src/";
const isPackageSource = (filename: string): boolean => filename.startsWith(packageSourcePrefix);

for (const [path, source] of Object.entries(sectionSources)) {
  sourceMap.set(path.replace("./sections/", "apps/site/src/sections/"), source as string);
}

for (const [path, source] of Object.entries(packageSources)) {
  const filename = path.slice(path.indexOf(packageSourcePrefix));
  sourceMap.set(filename, source as string);
}

export function sourcesFor(sectionId: string): SourceTab[] {
  const playground = playgrounds.find((item) => item.id === sectionId);
  return (playground?.s ?? []).flatMap((filename) => {
    const source = sourceMap.get(filename);
    return source ? [{ filename, source }] : [];
  });
}

export function docsForSource(sectionId: string, filename: string): SourceDoc[] {
  const playground = playgrounds.find((item) => item.id === sectionId);
  const source = sourceMap.get(filename);
  if (!playground || !source || !isPackageSource(filename)) return [];

  return playground.x.flatMap((name) => {
    const text = docFor(source, name);
    return text ? [{ name, text }] : [];
  });
}

export function docsForSection(sectionId: string): SourceDoc[] {
  const firstPackageSource = sourcesFor(sectionId).find((tab) => isPackageSource(tab.filename));
  return firstPackageSource ? docsForSource(sectionId, firstPackageSource.filename) : [];
}
