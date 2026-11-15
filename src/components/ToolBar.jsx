import React from "react";
import {
  Baseline,
  Palette,
  BellPlus,
  UserPlus,
  EllipsisVertical,
  Undo2,
  Redo2,
  ImageIcon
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

function ToolBar() {
  return (
    <div className="flex items-center gap-1">
      <ToolButton label="Formatting options">
        <Baseline size={20} />
      </ToolButton>
      <ToolButton label="Background options">
        <Palette size={20} />
      </ToolButton>
      <ToolButton label="Remind me">
        <BellPlus size={20} />
      </ToolButton>
      <ToolButton label="Collaborator">
        <UserPlus size={20} />
      </ToolButton>
      <ToolButton label="Add image">
        <ImageIcon size={20} />
      </ToolButton>
      <ToolButton label="More">
        <EllipsisVertical size={20} />
      </ToolButton>
      <ToolButton label="Undo" disabled>
        <Undo2 size={20} />
      </ToolButton>
      <ToolButton label="Redo" disabled>
        <Redo2 size={20} />
      </ToolButton>
    </div>
  );
}

export default ToolBar;
