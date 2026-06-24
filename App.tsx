import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Workforce from "./pages/Workforce";
import Skills from "./pages/Skills";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <BrowserRouter>
      <Sidebar />

      <div className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/workforce" element={<Workforce />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}