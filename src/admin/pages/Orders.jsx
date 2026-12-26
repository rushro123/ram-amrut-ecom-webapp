import { useState } from "react";
import DataTable from "../components/DataTable.jsx";
import StatusTag from "../components/StatusTag.jsx";

const NEXT = { New: "Packed", Packed: "Shipped", Shipped: "Delivered" };

export default function Orders({ orders, setOrders }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const shown = orders.filter((o) => (status === "All" || o.status === status) &&
    `${o.id} ${o.customer}`.toLowerCase().includes(query.toLowerCase()));
  const advance = (id) => setOrders(orders.map((o) => (o.id === id ? { ...o, status: NEXT[o.status] } : o)));

  return (
    <>
      <div className="row">
        <label>Search<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Order number or name" /></label>
        <label>Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {["All", "New", "Packed", "Shipped", "Delivered"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
      <DataTable head={["Order", "Customer", "Items", "Total", "Payment", "Status", ""]}>
        {shown.map((o) => (
          <tr key={o.id}>
            <td>#{o.id}</td><td>{o.customer}</td><td>{o.items}</td><td>₹{o.total}</td><td>{o.payment}</td>
            <td><StatusTag status={o.status} /></td>
            <td>{NEXT[o.status] && <button onClick={() => advance(o.id)}>Mark {NEXT[o.status].toLowerCase()}</button>}</td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}
