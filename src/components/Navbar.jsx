import {
  Menu,
  Search,
  RotateCw,
  LayoutGrid,
  Rows3,
  Settings,
  Grip,
} from "lucide-react";
import logo from "../assets/logo.png";

const IconButton = ({ children, label, onClick }) => (
  <button
    aria-label={label}
    title={label}
    onClick={onClick}
    className="flex h-12 w-12 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100"
  >
    {children}
  </button>
);

export default function Navbar({ setPanelOpen, query, setQuery, gridView, onToggleView, onRefresh }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex h-16 items-center border-b border-gray-200 bg-white px-4">
      {/* Left: menu + logo + title */}
      <div className="flex w-64 items-center gap-2">
        <button
          aria-label="Main menu"
          title="Main menu"
          className="flex h-12 w-12 items-center justify-center rounded-full  text-gray-700 hover:bg-gray-100"
          onClick={() => setPanelOpen((prev) => !prev)}
        >
          <Menu size={22} />
        </button>
        <img src={logo} alt="Keep" className="h-10 w-10" />
        <span className="text-[22px] text-gray-600">Keep</span>
      </div>

      {/* Center: search */}
      <div className="flex h-12 w-full max-w-180 items-center gap-4 rounded-lg bg-gray-100 px-4 focus-within:bg-white focus-within:shadow-md">
        <Search size={22} className="text-gray-600" />
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-full w-full bg-transparent text-base outline-none placeholder:text-gray-600"
        />
      </div>

      {/* Right: actions */}
      <div className="ml-auto flex items-center gap-1">
        <IconButton
          label="Refresh"
          onClick={onRefresh}
        >
          <RotateCw size={22} />
        </IconButton>
        <IconButton label={gridView ? "List view" : "Grid view"} onClick={onToggleView}>
          {gridView ? <Rows3 size={22} /> : <LayoutGrid size={22} />}
        </IconButton>
        <IconButton label="Settings">
          <Settings size={22} />
        </IconButton>
        <IconButton label="Google apps">
          <Grip size={22} />
        </IconButton>

        {/* <button
          aria-label="Account"
          className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 text-lg font-medium text-white ring-2 ring-blue-500 ring-offset-2"
        >
          N
        </button> */}
      </div>
    </header>
  );
}
