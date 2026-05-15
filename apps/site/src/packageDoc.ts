import packageJson from "../../../packages/keyboard-navigation/package.json?raw";
import readme from "../../../packages/keyboard-navigation/README.md?raw";
import indexSource from "../../../packages/keyboard-navigation/src/index.ts?raw";
import { extractExports } from "@interactive-os/document";

export const publicExports = [...extractExports(indexSource)].sort();

const pkg = JSON.parse(packageJson) as {
  name: string;
  version: string;
  description: string;
  license: string;
  dependencies?: Record<string, string>;
};

export const packageDoc = {
  name: pkg.name,
  title: pkg.name.split("/").pop() ?? pkg.name,
  version: pkg.version,
  description: pkg.description,
  license: pkg.license,
  runtimeDeps: Object.keys(pkg.dependencies ?? {}).length,
  publicExports: publicExports.length,
  summary: summaryFromReadme(readme) ?? pkg.description,
};

function summaryFromReadme(text: string): string | undefined {
  return text
    .split(/\n\n+/)
    .find((block) => !block.startsWith("#") && !block.startsWith("```"))
    ?.trim();
}
