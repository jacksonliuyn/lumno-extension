import { integer } from './settings/schema';

// Validate settings and incoming messages with the same defaults and bounds.
export const GRID_MIN = 1;
export const GRID_MAX = 10;
export const DEFAULT_COLUMNS = 5;
export const DEFAULT_MAX_ROWS = 4;
const bounds = { min: GRID_MIN, max: GRID_MAX, blankIsMissing: true };
export const columnsSchema = integer({ ...bounds, fallback: DEFAULT_COLUMNS });
export const maxRowsSchema = integer({ ...bounds, fallback: DEFAULT_MAX_ROWS });

export interface TabSwitcherGrid {
  columns: number;
  maxRows: number;
}

// Keep the column when wrapping between rows, unless the last row ends early.
export function adjacentRowIndex(index: number, length: number, columns: number, direction: number): number {
  const rows = Math.ceil(length / columns);
  const row = Math.floor(index / columns);
  const nextRow = (row + direction + rows) % rows;
  return Math.min(nextRow * columns + index % columns, length - 1);
}
