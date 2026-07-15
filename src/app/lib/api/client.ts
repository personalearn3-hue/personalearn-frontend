// Central data-access seam — the single boundary between the UI and "where data comes from".
//
// Today there is no backend, so requests resolve from the fixtures in `lib/mockData.ts`
// with a small simulated latency (so screens exercise their real loading / error states).
//
// When the backend lands (M8–M11): set `VITE_API_URL` in a `.env` file. `USE_MOCKS` flips
// to false automatically and the `apiGet`/`apiSend` paths in `resources.ts` take over.
// No screen needs to change — they only ever talk to the hooks in `hooks.ts`.

export const API_BASE = import.meta.env.VITE_API_URL ?? "";

/** True while no API URL is configured — the app serves mock fixtures. */
export const USE_MOCKS = API_BASE === "";

const TOKEN_KEY = "personalearn.token";

export function getToken(): string | null {
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  sessionStorage.removeItem(TOKEN_KEY);
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const MOCK_LATENCY_MS = 350;

/** Resolve a mock fixture after a short delay, deep-cloned so callers can't mutate the source. */
export function mockResolve<T>(data: T, latency = MOCK_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(data)), latency);
  });
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { Accept: "application/json", ...authHeaders() },
  });
  if (!res.ok) throw new Error(`GET ${path} failed (${res.status})`);
  return (await res.json()) as T;
}

export async function apiSend<T>(
  path: string,
  method: "POST" | "PUT" | "PATCH" | "DELETE",
  body?: unknown,
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json", Accept: "application/json", ...authHeaders() },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    let message = `${method} ${path} failed (${res.status})`;
    try {
      const errBody = await res.json();
      if (errBody?.message) message = errBody.message;
    } catch { /* ignore parse failures */ }
    throw new Error(message);
  }
  return (await res.json()) as T;
}
