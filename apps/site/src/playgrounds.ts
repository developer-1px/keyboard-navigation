import type { ComponentType } from "react";
import { collectPlaygrounds } from "@interactive-os/site-generator";

export type PlaygroundMeta = {
  id: string;
  order: number;
  label: string;
  summary?: string;
  exports: readonly string[];
  sources: readonly string[];
  tags: readonly { name: string; text: string }[];
};

export type PlaygroundEntry = PlaygroundMeta & {
  Component: ComponentType;
};

type PlaygroundModule = {
  default: ComponentType;
};

const modules = import.meta.glob("./sections/*Playground.tsx", {
  eager: true,
}) as Record<string, PlaygroundModule>;

const sources = import.meta.glob("./sections/*Playground.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const playgrounds: PlaygroundEntry[] = collectPlaygrounds<ComponentType>({
  sourceModules: sources,
  componentModules: modules,
});
