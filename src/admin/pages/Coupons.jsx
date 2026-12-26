import DataTable from "../components/DataTable.jsx";
import StatusTag from "../components/StatusTag.jsx";

export default function Coupons({ coupons, setCoupons }) {
  function add(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const code = f.code.toUpperCase();
    if (coupons.some((c) => c.code === code)) return window.alert("That code already exists.");
    setCoupons([...coupons, { code, discount: +f.discount, min: +f.min, active: true }]);
    e.target.reset();
  }

  return (
    <>
      <DataTable head={["Code", "Discount", "Minimum order", "Status", ""]}>
        {coupons.map((c) => (
          <tr key={c.code}>
            <td><b>{c.code}</b></td><td>{c.discount}%</td><td>₹{c.min}</td>
            <td><StatusTag status={c.active ? "Active" : "Paused"} /></td>
            <td><button onClick={() => setCoupons(coupons.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)))}>{c.active ? "Pause" : "Resume"}</button></td>
          </tr>
        ))}
      </DataTable>
      <form className="card form" onSubmit={add}>
        <h2>New coupon</h2>
        <label>Code<input name="code" required pattern="[A-Za-z0-9]{3,20}" /></label>
        <label>Discount (%)<input name="discount" type="number" required min="1" max="100" /></label>
        <label>Minimum order (₹)<input name="min" type="number" required min="0" /></label>
        <button className="primary">Create coupon</button>
      </form>
    </>
  );
}
