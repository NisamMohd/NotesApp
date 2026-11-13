import { useState } from "react";
import { Lightbulb, Bell, Pencil, Archive, Trash2 } from "lucide-react";

const items = [
  { label: "Notes", icon: Lightbulb },
  { label: "Reminders", icon: Bell },
  { label: "Edit Labels", icon: Pencil },
  { label: "Archive", icon: Archive },
  { label: "Trash", icon: Trash2 },
];

function SidePanel({ open }) {
  const [active, setActive] = useState("Notes");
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
      {items.map(({ label, icon: Icon }) => (
        <button
          key={label}
          title={label}
          onClick={() => setActive(label)}
          className={`flex h-12 items-center text-sm text-gray-700 ${
            expanded
              ? "w-full gap-8 rounded-r-full pl-6"
              : "mx-auto w-12 justify-center rounded-full"
          } ${active === label ? "bg-amber-100" : "hover:bg-gray-100"}`}
        >
          <Icon size={22} className="shrink-0" />
          {expanded && <span className="whitespace-nowrap">{label}</span>}
        </button>
      ))}
    </aside>
  );
}

export default SidePanel;