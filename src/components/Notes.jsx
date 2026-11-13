import { useState, useRef, useEffect } from "react";
import {
  SquareCheck,
  Brush,
  Image as ImageIcon,
  Pin,
  Baseline,
  Palette,
  BellPlus,
  UserPlus,
  EllipsisVertical,
  Undo2,
  Redo2,
} from "lucide-react";

const ToolButton = ({ label, disabled, children }) => (
  <button
    title={label}
    aria-label={label}
    disabled={disabled}
    className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 disabled:cursor-default disabled:text-gray-300 disabled:hover:bg-transparent"
  >
    {children}
  </button>
);

const BarButton = ({ label, onClick, children }) => (
  <button
    title={label}
    aria-label={label}
    onClick={onClick}
    className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
  >
    {children}
  </button>
);

export default function Notes({ onAdd }) {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState(false);
  const boxRef = useRef(null);

  const saveAndClose = () => {
    if (title.trim() || body.trim()) {
      onAdd?.({
        id: Date.now(),
        title: title.trim(),
        body: body.trim(),
        pinned,
        status: "notes",
      });
    }
    setTitle("");
    setBody("");
    setPinned(false);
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

  return (
    <div
      ref={boxRef}
      className="mx-auto mt-6 w-full max-w-[600px] rounded-lg border border-gray-300 bg-white shadow-lg"
    >
      {!expanded ? (
        /* Collapsed bar */
        <div className="flex h-12 items-center px-4">
          <input
            type="text"
            placeholder="Take a note..."
            onFocus={() => setExpanded(true)}
            className="h-full flex-1 bg-transparent text-base outline-none placeholder:text-gray-600"
          />
          <div className="flex items-center gap-1">
            <BarButton label="New list" onClick={() => setExpanded(true)}>
              <SquareCheck size={22} />
            </BarButton>
            <BarButton label="New note with drawing">
              <Brush size={22} />
            </BarButton>
            <BarButton label="New note with image">
              <ImageIcon size={22} />
            </BarButton>
          </div>
        </div>
      ) : (
        /* Expanded card */
        <div className="px-4 pt-3">
          {/* Title + pin */}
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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
            >
              <Pin size={20} className={pinned ? "fill-current" : ""} />
            </button>
          </div>

          {/* Note body */}
          <textarea
            autoFocus
            rows={2}
            placeholder="Take a note..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-3 w-full resize-none bg-transparent text-sm outline-none placeholder:text-gray-500"
          />

          {/* Toolbar */}
          <div className="flex items-center pb-2 pt-2">
            <div className="flex items-center gap-1">
              <ToolButton label="Formatting options"><Baseline size={20} /></ToolButton>
              <ToolButton label="Background options"><Palette size={20} /></ToolButton>
              <ToolButton label="Remind me"><BellPlus size={20} /></ToolButton>
              <ToolButton label="Collaborator"><UserPlus size={20} /></ToolButton>
              <ToolButton label="Add image"><ImageIcon size={20} /></ToolButton>
              <ToolButton label="More"><EllipsisVertical size={20} /></ToolButton>
              <ToolButton label="Undo" disabled><Undo2 size={20} /></ToolButton>
              <ToolButton label="Redo" disabled><Redo2 size={20} /></ToolButton>
            </div>

            <button
              onClick={saveAndClose}
              className="ml-auto rounded px-4 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}