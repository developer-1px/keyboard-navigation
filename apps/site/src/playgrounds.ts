import type { ComponentType } from "react";

export type PlaygroundMeta = {
  id: string;
  order: number;
  label: string;
  summary: string;
  x: readonly string[];
  s: readonly string[];
};

export type PlaygroundEntry = PlaygroundMeta & {
  Component: ComponentType;
};

type PlaygroundModule = Record<string, unknown> & {
  default: ComponentType;
  playground: PlaygroundMeta;
};

const modules = import.meta.glob("./sections/*Playground.tsx", {
  eager: true,
}) as Record<string, PlaygroundModule>;

export const playgrounds: PlaygroundEntry[] = Object.values(modules)
  .map((module) => ({
    ...module.playground,
    Component: module.default,
  }))
  .sort((a, b) => a.order - b.order);
