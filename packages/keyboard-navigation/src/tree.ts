interface VisibleTreeOptions<T> {
  roots: readonly T[];
  children: (item: T) => readonly T[];
  isExpanded: (item: T) => boolean;
}

/**
 * Return the visible depth-first order of a tree collection.
 *
 * Collapsed branches remain in the output but their descendants do not.
 */
export function visibleTreeItems<T>(options: VisibleTreeOptions<T>): T[] {
  const out: T[] = [];
  const visit = (items: readonly T[]): void => {
    for (const item of items) {
      out.push(item);
      if (options.isExpanded(item)) visit(options.children(item));
    }
  };
  visit(options.roots);
  return out;
}
