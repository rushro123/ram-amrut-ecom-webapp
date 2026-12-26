import { useState } from "react";
import DataTable from "../components/DataTable.jsx";
import StatusTag from "../components/StatusTag.jsx";
import { sellingPrice, stockStatus } from "../price.js";

function Field({ label, ...props }) {
  return <label>{label}<input required {...props} /></label>;
}

export default function Products({ products, setProducts }) {
  const [editId, setEditId] = useState(null);
  const editing = products.find((p) => p.id === editId);

  function add(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    setProducts([...products, { id: Date.now(), name: f.name.trim(), size: f.size.trim(), price: +f.price, stock: +f.stock, discount: +f.discount }]);
    e.target.reset();
  }

  function save(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    setProducts(products.map((p) => p.id === editId
      ? { ...p, stock: p.stock + +f.add, price: +f.price, discount: +f.discount } : p));
    setEditId(null);
  }

  return (
    <>
      <DataTable head={["Product", "Stock", "Price", "Discount", "Selling price", ""]}>
        {products.map((p) => (
          <tr key={p.id}>
            <td><b>{p.name}</b><br />{p.size}</td>
            <td>{p.stock} <StatusTag status={stockStatus(p.stock)} /></td>
            <td>₹{p.price}</td>
            <td>{p.discount}%</td>
            <td><b>₹{sellingPrice(p.price, p.discount)}</b></td>
            <td><button onClick={() => setEditId(p.id)}>Edit</button></td>
          </tr>
        ))}
      </DataTable>

      {editing && (
        <form key={editing.id} className="card form tint" onSubmit={save}>
          <h2>Edit: {editing.name} {editing.size}</h2>
          <Field label="Add stock (units)" name="add" type="number" min="0" step="1" defaultValue="0" />
          <Field label="Price (₹)" name="price" type="number" min="1" step="0.01" defaultValue={editing.price} />
          <Field label="Discount (%)" name="discount" type="number" min="0" max="100" defaultValue={editing.discount} />
          <button className="primary">Save changes</button>
          <button type="button" onClick={() => setEditId(null)}>Cancel</button>
        </form>
      )}

      <form className="card form" onSubmit={add}>
        <h2>Add a new product</h2>
        <Field label="Product photo" name="photo" type="file" accept="image/*" required={false} />
        <Field label="Product name" name="name" pattern=".*\S.*" />
        <Field label="Description" name="description" required={false} />
        <Field label="Pack size" name="size" placeholder="250 g" pattern=".*\S.*" />
        <Field label="Price (₹)" name="price" type="number" min="1" step="0.01" />
        <Field label="Stock (units)" name="stock" type="number" min="0" step="1" />
        <Field label="Discount (%)" name="discount" type="number" min="0" max="100" defaultValue="0" />
        <button className="primary">Add product</button>
      </form>
    </>
  );
}
