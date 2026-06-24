import { useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top bar (mobile only) */}
      <div className="topbar">
        <button onClick={() => setOpen(!open)}>☰</button>
        <h3>Dashboard</h3>
      </div>

      {/* Sidebar */}
      <div className={`sidebar ${open ? "show" : ""}`}>
        <h3>Menu</h3>

        <Link to="/">Dashboard</Link>
        <Link to="/workforce">Workforce</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/reports">Reports</Link>
      </div>
    </>
  );
}