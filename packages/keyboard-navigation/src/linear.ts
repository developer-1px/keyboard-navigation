type LinearNavigationAction = "previous" | "next" | "first" | "last";

interface LinearNavigationOptions {
  /** When true, previous/next wrap around collection boundaries. */
  wrap?: boolean;
}

const modulo = (n: number, m: number): number => ((n % m) + m) % m;

/**
 * Move inside a one-dimensional collection.
 *
 * APG patterns use this primitive under both roving tabindex and
 * aria-activedescendant implementations. This function deliberately returns
 * only an item id; focus and ARIA attributes are consumer responsibilities.
 */
export function moveLinear<T>(
  items: readonly T[],
  current: T,
  action: LinearNavigationAction,
  options: LinearNavigationOptions = {},
): T | null {
  if (items.length === 0) return null;
  if (action === "first") return items[0] ?? null;
  if (action === "last") return items[items.length - 1] ?? null;

  const index = items.indexOf(current);
  if (index < 0) return null;

  const delta = action === "next" ? 1 : -1;
  const next = index + delta;
  if (options.wrap) return items[modulo(next, items.length)] ?? null;
  if (next < 0 || next >= items.length) return null;
  return items[next] ?? null;
}
