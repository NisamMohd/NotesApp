// App.jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import SidePanel from "./components/SidePanel";
import Notes from "./components/Notes";

export default function App() {
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <>
      <Navbar setPanelOpen={setPanelOpen} />
      <SidePanel open={panelOpen} />
      <main className={`pt-16 transition-all ${panelOpen ? "pl-72" : "pl-20"}`}>
        <Notes/>
      </main>
    </>
  );
}