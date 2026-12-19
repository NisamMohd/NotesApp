import { useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import SidePanel from "./components/SidePanel";
import Notes from "./pages/Notes";
import { api } from "./api";

export default function App() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [view, setView] = useState("notes"); // notes | reminders | archive | trash
  const [query, setQuery] = useState("");
  const [gridView, setGridView] = useState(true);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setNotes(await api.list());
      setError("");
    } catch {
      setError("Can't reach the server. Start it with `npm run server`.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    api
      .list()
      .then((data) => !cancelled && setNotes(data))
      .catch(() => !cancelled && setError("Can't reach the server. Start it with `npm run server`."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const addNote = async (note) => {
    try {
      const created = await api.create(note);
      setNotes((prev) => [created, ...prev]);
    } catch {
      setError("Couldn't save the note.");
    }
  };

  // Optimistic update; reload from the server if it fails
  const updateNote = async (id, patch) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
    try {
      await api.update(id, patch);
    } catch {
      setError("Couldn't update the note.");
      load();
    }
  };

  const deleteNote = async (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    try {
      await api.remove(id);
    } catch {
      setError("Couldn't delete the note.");
      load();
    }
  };

  const emptyTrash = async () => {
    const trashed = notes.filter((n) => n.status === "trashed");
    setNotes((prev) => prev.filter((n) => n.status !== "trashed"));
    try {
      await Promise.all(trashed.map((n) => api.remove(n.id)));
    } catch {
      setError("Couldn't empty the trash.");
      load();
    }
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((n) => {
      const inView =
        view === "notes" ? n.status === "notes"
        : view === "reminders" ? n.status === "notes" && !!n.reminder
        : view === "archive" ? n.status === "archived"
        : n.status === "trashed";
      if (!inView) return false;
      return !q || n.title?.toLowerCase().includes(q) || n.body?.toLowerCase().includes(q);
    });
  }, [notes, view, query]);

  return (
    <>
      <Navbar
        setPanelOpen={setPanelOpen}
        query={query}
        setQuery={setQuery}
        gridView={gridView}
        onToggleView={() => setGridView((g) => !g)}
        onRefresh={load}
      />
      <SidePanel open={panelOpen} active={view} onSelect={setView} />
      <main className={`pt-16 pb-10 transition-all ${panelOpen ? "pl-72" : "pl-20"}`}>
        {error && (
          <div className="mx-auto mt-4 max-w-150 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
            {error}
          </div>
        )}
        {loading ? (
          <p className="mt-16 text-center text-gray-500">Loading…</p>
        ) : (
          <Notes
            view={view}
            notes={visible}
            gridView={gridView}
            searching={!!query.trim()}
            onAdd={addNote}
            onUpdate={updateNote}
            onDelete={deleteNote}
            onEmptyTrash={emptyTrash}
          />
        )}
      </main>
    </>
  );
}
