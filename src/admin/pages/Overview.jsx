import { useState } from "react";
import StatCard from "../components/StatCard.jsx";
import { week } from "../data.js";

export default function Overview({ products, orders }) {
  const [metric, setMetric] = useState("Orders");
  const col = metric === "Orders" ? 1 : 2;
  const max = Math.max(...week.map((d) => d[col]));
  const most = Math.max(1, ...products.map((p) => p.stock));
  return (
    <>
      <section className="hero">
        <div>Sales today (sample)<b>₹{week.at(-1)[2].toLocaleString("en-IN")}</b></div>
      </section>
      <div className="row">
        {["New", "Packed", "Shipped", "Delivered"].map((s) => (
          <StatCard key={s} tone={s === "New" ? "warn" : s === "Delivered" ? "good" : "info"}
            label={s === "New" ? "To be packed" : s} value={orders.filter((o) => o.status === s).length} />
        ))}
      </div>
      <section className="card">
        <h2>Last 7 days</h2>
        {["Orders", "Sales"].map((m) => (
          <button key={m} className="pill" aria-pressed={metric === m} onClick={() => setMetric(m)}>{m}</button>
        ))}
        <div className="chart">
          {week.map((d) => (
            <div key={d[0]}>
              <span>{col === 2 ? "₹" : ""}{d[col]}</span>
              <i style={{ height: (d[col] / max) * 160 }} />
              <span>{d[0]}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <h2>Stock levels</h2>
        {products.map((p) => (
          <label key={p.id}>{p.name}, {p.size}: {p.stock} units
            <meter min="0" max={most} low={11} optimum={most} value={p.stock} />
          </label>
        ))}
      </section>
    </>
  );
}
