interface TypeaheadItem<T> {
  item: T;
  label: string;
}

/**
 * Match APG type-ahead query against collection item labels.
 *
 * Buffer timing belongs to the keyboard package or consumer state; this helper
 * only performs the prefix match over already-visible candidates.
 */
export function findTypeaheadMatch<T>(
  items: readonly TypeaheadItem<T>[],
  query: string,
): T | null {
  const normalized = query.toLocaleLowerCase();
  if (!normalized) return null;
  return items.find(({ label }) => label.toLocaleLowerCase().startsWith(normalized))?.item ?? null;
}
