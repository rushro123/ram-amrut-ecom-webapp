const TONES = { New: "warn", Paused: "warn", "Low stock": "warn", Pending: "warn", Packed: "info", Shipped: "info", Blocked: "bad", "Out of stock": "bad" };

export default function StatusTag({ status }) {
  return <span className={`tag ${TONES[status] || ""}`}>{status}</span>;
}
