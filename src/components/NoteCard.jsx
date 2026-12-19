import { formatReminder } from "../utils";
import { Pin, Archive, ArchiveRestore, Trash2, Undo2, X, Bell } from "lucide-react";

const CardButton = ({ label, onClick, children }) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    className="flex h-8 w-8 items-center justify-center rounded-full text-gray-700 hover:bg-black/10"
  >
    {children}
  </button>
);

export default function NoteCard({ note, view, onUpdate, onDelete, onOpen }) {
  const trashed = note.status === "trashed";
  const overdue = note.reminder && new Date(note.reminder) < new Date();

  return (
    <div
      onClick={() => !trashed && onOpen(note)}
      style={{ backgroundColor: note.color || "#ffffff" }}
      className={`group relative mb-4 break-inside-avoid rounded-lg border border-gray-300 p-4 transition-shadow hover:shadow-md ${
        trashed ? "" : "cursor-pointer"
      }`}
    >
      {!trashed && view !== "archive" && (
        <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
          <CardButton
            label={note.pinned ? "Unpin note" : "Pin note"}
            onClick={() => onUpdate(note.id, { pinned: !note.pinned })}
          >
            <Pin size={18} className={note.pinned ? "fill-current" : ""} />
          </CardButton>
        </div>
      )}

      {note.title && <h3 className="mb-2 pr-8 text-base font-medium break-words">{note.title}</h3>}
      {note.body && <p className="text-sm whitespace-pre-wrap break-words">{note.body}</p>}

      {note.reminder && (
        <span
          className={`mt-3 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${
            overdue ? "border-red-300 text-red-700 line-through" : "border-gray-400 text-gray-700"
          }`}
        >
          <Bell size={12} /> {formatReminder(note.reminder)}
          {!trashed && (
            <X
              size={12}
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onUpdate(note.id, { reminder: "" });
              }}
            />
          )}
        </span>
      )}

      <div className="mt-2 flex items-center opacity-0 transition-opacity group-hover:opacity-100">
        {trashed ? (
          <>
            <CardButton label="Restore" onClick={() => onUpdate(note.id, { status: "notes" })}>
              <Undo2 size={18} />
            </CardButton>
            <CardButton label="Delete forever" onClick={() => onDelete(note.id)}>
              <Trash2 size={18} />
            </CardButton>
          </>
        ) : (
          <>
            {note.status === "archived" ? (
              <CardButton label="Unarchive" onClick={() => onUpdate(note.id, { status: "notes" })}>
                <ArchiveRestore size={18} />
              </CardButton>
            ) : (
              <CardButton label="Archive" onClick={() => onUpdate(note.id, { status: "archived", pinned: false })}>
                <Archive size={18} />
              </CardButton>
            )}
            <CardButton label="Delete" onClick={() => onUpdate(note.id, { status: "trashed", pinned: false })}>
              <Trash2 size={18} />
            </CardButton>
          </>
        )}
      </div>
    </div>
  );
}
