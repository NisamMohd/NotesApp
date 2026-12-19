import { useState } from "react";
import {
  Baseline,
  Palette,
  BellPlus,
  UserPlus,
  EllipsisVertical,
  Undo2,
  Redo2,
  Image as ImageIcon,
  Check,
} from "lucide-react";
import { COLORS } from "../colors";

const ToolButton = ({ label, disabled, active, onClick, children }) => (
  <button
    type="button"
    title={disabled ? `${label} (coming soon)` : label}
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
    className={`flex h-9 w-9 items-center justify-center rounded-full text-gray-600 hover:bg-black/5 disabled:cursor-default disabled:text-gray-300 disabled:hover:bg-transparent ${
      active ? "bg-black/10" : ""
    }`}
  >
    {children}
  </button>
);

function ToolBar({ color, onColor, reminder, onReminder }) {
  const [open, setOpen] = useState(null); // "color" | "remind" | null
  const toggle = (name) => setOpen((o) => (o === name ? null : name));

  return (
    <div className="relative flex items-center gap-1">
      <ToolButton label="Formatting options" disabled>
        <Baseline size={20} />
      </ToolButton>
      <ToolButton label="Background options" active={open === "color"} onClick={() => toggle("color")}>
        <Palette size={20} />
      </ToolButton>
      <ToolButton label="Remind me" active={open === "remind" || !!reminder} onClick={() => toggle("remind")}>
        <BellPlus size={20} />
      </ToolButton>
      <ToolButton label="Collaborator" disabled>
        <UserPlus size={20} />
      </ToolButton>
      <ToolButton label="Add image" disabled>
        <ImageIcon size={20} />
      </ToolButton>
      <ToolButton label="More" disabled>
        <EllipsisVertical size={20} />
      </ToolButton>
      <ToolButton label="Undo" disabled>
        <Undo2 size={20} />
      </ToolButton>
      <ToolButton label="Redo" disabled>
        <Redo2 size={20} />
      </ToolButton>

      {open === "color" && (
        <div className="absolute left-0 top-full z-20 mt-1 flex gap-1 rounded-lg border border-gray-200 bg-white p-2 shadow-lg">
          {COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              title={c.name}
              aria-label={c.name}
              onClick={() => {
                onColor(c.value);
                setOpen(null);
              }}
              style={{ backgroundColor: c.value }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 hover:border-gray-800"
            >
              {color === c.value && <Check size={14} />}
            </button>
          ))}
        </div>
      )}

      {open === "remind" && (
        <div className="absolute left-0 top-full z-20 mt-1 w-64 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
          <label className="mb-1 block text-xs text-gray-500">Remind me at</label>
          <input
            type="datetime-local"
            value={reminder || ""}
            onChange={(e) => onReminder(e.target.value)}
            className="w-full rounded border border-gray-300 px-2 py-1 text-sm"
          />
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                onReminder("");
                setOpen(null);
              }}
              className="rounded px-3 py-1 text-sm text-gray-700 hover:bg-gray-100"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="rounded px-3 py-1 text-sm font-medium text-gray-800 hover:bg-gray-100"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ToolBar;
