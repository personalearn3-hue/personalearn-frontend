// Shared primitives used across every feature module's schema.
// Pure contracts — no runtime data, no React. Anything here can be imported
// freely by both the UI and the transport layer (lib/api) without cycles.

/** A single (label, value) point for charts — quiz timelines, weekly activity, etc. */
export interface ChartPoint {
  label: string;
  value: number;
}

/** Normalised error shape every failed request should resolve to. */
export interface ApiError {
  status: number;
  message: string;
  /** Optional field-level errors keyed by form field name (for inline form errors). */
  fieldErrors?: Record<string, string>;
}

/** Standard wrapper for list endpoints that paginate. */
export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

/** Uniform async state shape — mirrors the hooks in lib/api/hooks.ts. */
export interface RequestState<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
}
