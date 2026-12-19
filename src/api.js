// Thin wrapper around json-server (run with `npm run server`)
const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

export const api = {
  list: () => request("/notes"),
  create: (note) => request("/notes", { method: "POST", body: JSON.stringify(note) }),
  update: (id, patch) =>
    request(`/notes/${id}`, { method: "PATCH", body: JSON.stringify(patch) }),
  remove: (id) => request(`/notes/${id}`, { method: "DELETE" }),
};
