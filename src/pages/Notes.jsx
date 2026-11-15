import { useState, useRef, useEffect } from "react";
import { Pin } from "lucide-react";

import CollapsedBar from "../components/CollapsedBar";
import ToolBar from "../components/ToolBar";

export default function Notes({ onAdd }) {
  const [expanded, setExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState(false);
  const boxRef = useRef(null);
  const [notes, setNotes] = useState([])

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
      className="mx-auto mt-6 w-full max-w-150 rounded-lg border border-gray-300 bg-white shadow-lg"
    >
      {!expanded ? (
        /* Collapsed bar */
        <CollapsedBar setExpanded={setExpanded} />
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

          <div className="flex items-center pb-2 pt-2">
            <ToolBar />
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
