import { useState } from "react";
import { Lightbulb, Bell, Archive, Trash2 } from "lucide-react";

const items = [
  { key: "notes", label: "Notes", icon: Lightbulb },
  { key: "reminders", label: "Reminders", icon: Bell },
  { key: "archive", label: "Archive", icon: Archive },
  { key: "trash", label: "Trash", icon: Trash2 },
];

function SidePanel({ open, active, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const expanded = open || hovered;

  return (
    <aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] bg-white pt-2 transition-all duration-200 ${
        expanded ? "w-72 pr-3" : "w-20"
      } ${hovered && !open ? "shadow-xl" : ""}`}
    >
      {items.map(({ key, label, icon }) => {
        const Icon = icon;
        return (
        <button
          key={key}
          title={label}
          onClick={() => onSelect(key)}
          className={`flex h-12 items-center text-sm text-gray-700 ${
            expanded
              ? "w-full gap-8 rounded-r-full pl-6"
              : "mx-auto w-12 justify-center rounded-full"
          } ${active === key ? "bg-amber-100" : "hover:bg-gray-100"}`}
        >
          <Icon size={22} className="shrink-0" />
          {expanded && <span className="whitespace-nowrap">{label}</span>}
        </button>
        );
      })}
    </aside>
  );
}

export default SidePanel;
