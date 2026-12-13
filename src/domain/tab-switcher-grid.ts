// The worker and the switcher view must agree on which tabs are selectable.
export const TAB_SWITCHER_COLUMNS = 5;
const TAB_SWITCHER_ROWS = 4;
export const TAB_SWITCHER_LIMIT = TAB_SWITCHER_COLUMNS * TAB_SWITCHER_ROWS;

// Keep the column when wrapping between rows, unless the last row ends early.
export function adjacentRowIndex(index: number, length: number, direction: number): number {
  const rows = Math.ceil(length / TAB_SWITCHER_COLUMNS);
  const row = Math.floor(index / TAB_SWITCHER_COLUMNS);
  const nextRow = (row + direction + rows) % rows;
  return Math.min(nextRow * TAB_SWITCHER_COLUMNS + index % TAB_SWITCHER_COLUMNS, length - 1);
}
