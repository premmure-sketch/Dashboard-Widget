// components/KPICard.tsx
interface Props {
  label: string;
  value: string | number;
}

export default function KPICard({ label, value }: Props) {
  return (
    <div style={{ padding: 10, border: "1px solid #ccc", margin: 10 }}>
      <h4>{label}</h4>
      <h2>{value}</h2>
    </div>
  );
}