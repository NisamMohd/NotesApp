import React from "react";
import { SquareCheck, Brush, Image as ImageIcon } from "lucide-react";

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

function CollapsedBar({ setExpanded }) {
  return (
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
  );
}

export default CollapsedBar;
