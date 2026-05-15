import packageJson from "../../../packages/keyboard-navigation/package.json?raw";
import readme from "../../../packages/keyboard-navigation/README.md?raw";
import publicApiSource from "../../../packages/keyboard-navigation/src/index.ts?raw";
import { createPackageSiteModel } from "@interactive-os/site-generator";
import { playgrounds } from "./playgrounds.ts";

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

export const packageSourcePrefix = "packages/keyboard-navigation/src/";

const sourceMap = new Map<string, string>();

for (const [path, source] of Object.entries(sectionSources)) {
  sourceMap.set(path.replace("./sections/", "apps/site/src/sections/"), source as string);
}

for (const [path, source] of Object.entries(packageSources)) {
  sourceMap.set(path.slice(path.indexOf(packageSourcePrefix)), source as string);
}

export const siteModel = createPackageSiteModel({
  packageJson,
  readme,
  publicApiSource,
  demos: playgrounds,
  sourceMap,
  isDocumentedSource: (filename) => filename.startsWith(packageSourcePrefix),
});

export const packageDoc = siteModel.packageDoc;
export const publicExports = siteModel.publicExports;
export const demoCoverage = siteModel.coverage;
