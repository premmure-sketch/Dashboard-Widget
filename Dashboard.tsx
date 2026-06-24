// pages/Dashboard.tsx
import KPICard from "../components/KPICard";

export default function Dashboard() {
  return (
    <div>
      <h2>Workforce Analytics Dashboard</h2>

      <KPICard label="Employees" value={1250} />
      <KPICard label="Attrition" value="12%" />
      <KPICard label="Hiring Rate" value="8%" />
      <KPICard label="Skill Coverage" value="91%" />
    </div>
  );
}