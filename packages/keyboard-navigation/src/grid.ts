type GridNavigationAction =
  | "left"
  | "right"
  | "up"
  | "down"
  | "rowStart"
  | "rowEnd"
  | "gridStart"
  | "gridEnd";

interface GridLocation {
  rowIndex: number;
  columnIndex: number;
}

function findGridLocation<T>(
  rows: readonly (readonly T[])[],
  current: T,
): GridLocation | null {
  for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
    const columnIndex = rows[rowIndex]!.indexOf(current);
    if (columnIndex >= 0) return { rowIndex, columnIndex };
  }
  return null;
}

/**
 * Move inside an APG-style data grid.
 *
 * Rows may be ragged; vertical movement clamps to the last cell in the target
 * row, matching common APG grid examples.
 */
export function moveGrid<T>(
  rows: readonly (readonly T[])[],
  current: T,
  action: GridNavigationAction,
): T | null {
  const location = findGridLocation(rows, current);
  if (!location) return null;

  const row = rows[location.rowIndex] ?? [];
  if (action === "left") return location.columnIndex > 0 ? row[location.columnIndex - 1] ?? null : null;
  if (action === "right") return location.columnIndex < row.length - 1 ? row[location.columnIndex + 1] ?? null : null;
  if (action === "rowStart") return row[0] ?? null;
  if (action === "rowEnd") return row[row.length - 1] ?? null;

  if (action === "gridStart") return rows[0]?.[0] ?? null;
  if (action === "gridEnd") {
    const lastRow = rows[rows.length - 1] ?? [];
    return lastRow[lastRow.length - 1] ?? null;
  }

  const nextRowIndex = location.rowIndex + (action === "down" ? 1 : -1);
  if (nextRowIndex < 0 || nextRowIndex >= rows.length) return null;
  const nextRow = rows[nextRowIndex] ?? [];
  return nextRow[Math.min(location.columnIndex, nextRow.length - 1)] ?? null;
}
