export default function StatCard({ label, value, tone = "" }) {
  return (
    <div className={`card stat ${tone}`}>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}
