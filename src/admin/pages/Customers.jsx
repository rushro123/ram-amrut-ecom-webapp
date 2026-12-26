import { useState } from "react";
import DataTable from "../components/DataTable.jsx";
import StatusTag from "../components/StatusTag.jsx";

export default function Customers({ customers, setCustomers }) {
  const [query, setQuery] = useState("");
  const shown = customers.filter((c) => `${c.name} ${c.email} ${c.phone}`.toLowerCase().includes(query.toLowerCase()));

  function toggle(c) {
    if (c.active && !window.confirm(`Block ${c.name}?`)) return;
    setCustomers(customers.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)));
  }

  return (
    <>
      <label>Search<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, email or mobile" /></label>
      <DataTable head={["Customer", "Phone", "Email", "Account", ""]}>
        {shown.map((c) => (
          <tr key={c.id}>
            <td><b>{c.name}</b><br />{c.email}</td>
            <td>{c.phone}</td>
            <td><StatusTag status={c.verified ? "Verified" : "Pending"} /></td>
            <td><StatusTag status={c.active ? "Active" : "Blocked"} /></td>
            <td><button onClick={() => toggle(c)}>{c.active ? "Block" : "Unblock"}</button></td>
          </tr>
        ))}
      </DataTable>
    </>
  );
}
