import { sellingPrice } from "../admin/price.js";
import { total } from "../total.js";

export default function Summary({ items, children }) {
  return (
    <aside className="summary">
      <h3>Your order</h3>
      {items.map((i) => <p key={i.id}><span>{i.size} × {i.qty}</span><span>₹{(sellingPrice(i.price, i.discount) * i.qty).toFixed(2)}</span></p>)}
      <p className="price"><span>Total</span><span>₹{total(items).toFixed(2)}</span></p>
      {children}
    </aside>
  );
}
