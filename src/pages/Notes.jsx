import { useState, useRef, useEffect } from "react";
import { Pin, Lightbulb, Bell, Archive, Trash2, SearchX } from "lucide-react";

import CollapsedBar from "../components/CollapsedBar";
import ToolBar from "../components/ToolBar";
import NoteCard from "../components/NoteCard";
import { formatReminder } from "../utils";
import EditModal from "../components/EditModal";

const EMPTY = {
  notes: { icon: Lightbulb, text: "Notes you add appear here" },
  reminders: { icon: Bell, text: "Notes with upcoming reminders appear here" },
  archive: { icon: Archive, text: "Your archived notes appear here" },
  trash: { icon: Trash2, text: "No notes in Trash" },
};

function Section({ label, notes, gridView, ...cardProps }) {
  if (!notes.length) return null;
  return (
    <section className="mb-8">
      {label && <h2 className="mb-2 text-xs font-medium tracking-widest text-gray-500 uppercase">{label}</h2>}
      <div className={gridView ? "columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4" : "mx-auto max-w-150"}>
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} {...cardProps} />
        ))}
      </div>
    </section>
  );
}

export default function Notes({ view, notes, gridView, searching, onAdd, onUpdate, onDelete, onEmptyTrash }) {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState(false);
  const [color, setColor] = useState("#ffffff");
  const [reminder, setReminder] = useState("");
  const [editing, setEditing] = useState(null);
  const boxRef = useRef(null);

  const saveAndClose = () => {
    if (title.trim() || body.trim()) {
      onAdd({
        title: title.trim(),
        body: body.trim(),
        pinned,
        color,
        reminder,
        status: "notes",
        createdAt: new Date().toISOString(),
      });
    }
    setTitle("");
    setBody("");
    setPinned(false);
    setColor("#ffffff");
    setReminder("");
    setExpanded(false);
  };

  // Save and collapse when clicking outside the card
  useEffect(() => {
    if (!expanded) return;
    const handleClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) saveAndClose();
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  });

  const cardProps = { view, gridView, onUpdate, onDelete, onOpen: setEditing };
  const sorted = [...notes].sort((a, b) =>
    view === "reminders" ? a.reminder.localeCompare(b.reminder) : 0
  );
  const pinnedNotes = view === "notes" ? sorted.filter((n) => n.pinned) : [];
  const others = view === "notes" ? sorted.filter((n) => !n.pinned) : sorted;
  // newest first within each section
  const newestFirst = (arr) => (view === "reminders" ? arr : [...arr].reverse());
  const Empty = searching ? { icon: SearchX, text: "No matching notes found" } : EMPTY[view];

  return (
    <div className="px-6">
      {view === "notes" && (
        <div
          ref={boxRef}
          style={{ backgroundColor: expanded ? color : "#ffffff" }}
          className="relative mx-auto mt-6 mb-10 w-full max-w-150 rounded-lg border border-gray-300 shadow-lg"
        >
          {!expanded ? (
            <CollapsedBar setExpanded={setExpanded} />
          ) : (
            <div className="px-4 pt-3">
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-transparent text-lg font-medium outline-none placeholder:text-gray-500"
                />
                <button
                  title={pinned ? "Unpin note" : "Pin note"}
                  onClick={() => setPinned((p) => !p)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-black/5"
                >
                  <Pin size={20} className={pinned ? "fill-current" : ""} />
                </button>
              </div>
              <textarea
                autoFocus
                rows={2}
                placeholder="Take a note..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="mt-3 w-full resize-none bg-transparent text-sm outline-none placeholder:text-gray-500"
              />
              {reminder && (
                <span className="mb-1 inline-flex items-center gap-1 rounded-full border border-gray-400 px-2 py-0.5 text-xs text-gray-700">
                  <Bell size={12} /> {formatReminder(reminder)}
                </span>
              )}
              <div className="flex items-center pb-2 pt-2">
                <ToolBar color={color} onColor={setColor} reminder={reminder} onReminder={setReminder} />
                <button
                  onClick={saveAndClose}
                  className="ml-auto rounded px-4 py-1.5 text-sm font-medium text-gray-800 hover:bg-black/5"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {view === "trash" && notes.length > 0 && (
        <div className="mx-auto mt-6 mb-8 flex max-w-150 items-center justify-between rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700">
          <span>Notes in Trash can be restored or deleted forever.</span>
          <button onClick={onEmptyTrash} className="rounded px-3 py-1 font-medium text-blue-700 hover:bg-white">
            Empty Trash
          </button>
        </div>
      )}

      {notes.length === 0 ? (
        <div className="mt-24 flex flex-col items-center text-gray-400">
          <Empty.icon size={96} strokeWidth={1} />
          <p className="mt-4 text-xl">{Empty.text}</p>
        </div>
      ) : (
        <>
          <Section label="Pinned" notes={newestFirst(pinnedNotes)} {...cardProps} />
          <Section label={pinnedNotes.length ? "Others" : ""} notes={newestFirst(others)} {...cardProps} />
        </>
      )}

      {editing && (
        <EditModal
          key={editing.id}
          note={editing}
          onSave={onUpdate}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
