import { useEffect, useState } from "react";
import { Pin } from "lucide-react";
import ToolBar from "./ToolBar";

export default function EditModal({ note, onSave, onClose }) {
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);
  const [pinned, setPinned] = useState(note.pinned);
  const [color, setColor] = useState(note.color || "#ffffff");
  const [reminder, setReminder] = useState(note.reminder || "");

  const close = () => {
    const patch = { title: title.trim(), body: body.trim(), pinned, color, reminder };
    const changed = Object.keys(patch).some((k) => patch[k] !== (note[k] ?? (k === "reminder" ? "" : note[k])));
    if (changed) onSave(note.id, patch);
    onClose();
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-24"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        style={{ backgroundColor: color }}
        className="w-full max-w-150 rounded-lg border border-gray-300 px-4 pt-3 shadow-2xl"
      >
        <div className="flex items-center">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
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
          rows={6}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Take a note..."
          className="mt-3 w-full resize-none bg-transparent text-sm outline-none placeholder:text-gray-500"
        />
        <div className="flex items-center pb-2 pt-2">
          <ToolBar color={color} onColor={setColor} reminder={reminder} onReminder={setReminder} />
          <button onClick={close} className="ml-auto rounded px-4 py-1.5 text-sm font-medium text-gray-800 hover:bg-black/5">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
