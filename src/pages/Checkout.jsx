import { useState } from "react";
import useStored from "../useStored.js";
import Summary from "../components/Summary.jsx";
import { total } from "../total.js";
import { orders as sample } from "../admin/data.js";

const FIELDS = [
  ["First name", "first", {}], ["Last name", "last", {}],
  ["Mobile number", "mobile", { pattern: "[6-9][0-9]{9}", inputMode: "numeric", maxLength: 10 }],
  ["PIN code", "pin", { pattern: "[1-9][0-9]{5}", inputMode: "numeric", maxLength: 6 }],
  ["Flat, house, building", "flat", {}], ["Area, street, village", "area", {}],
  ["Landmark (optional)", "landmark", { required: false }], ["City", "city", {}], ["State", "state", {}],
];

export default function Checkout({ items, clear }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState("");
  const [code, setCode] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState(0);
  const [orders, setOrders] = useStored("orders", sample);

  if (placed) return <main className="wrap"><h2>Order #{placed} placed.</h2><p>This is a demo: no payment was taken.</p><a className="btn" href="#top">Back home</a></main>;
  if (!items.length) return <main className="wrap"><h2>Your cart is empty.</h2><a className="btn" href="#shop">Shop moringa</a></main>;

  // DEMO ONLY: a real code must be generated, emailed and checked on the server
  const send = (e) => { e.preventDefault(); setSent(String(Math.floor(100000 + Math.random() * 900000))); setCode(""); setError(""); };
  const verify = (e) => { e.preventDefault(); if (code === sent) { setVerified(true); setError(""); } else setError("That code does not match."); };

  function place(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const id = Math.max(1000, ...orders.map((o) => o.id)) + 1;
    setOrders([{ id, customer: `${f.first} ${f.last}`, items: items.map((i) => `${i.size} × ${i.qty}`).join(", "), total: total(items), payment: f.payment, status: "New" }, ...orders]);
    setPlaced(id);
    clear();
  }

  return (
    <main className="wrap">
      <h2>Almost at your door.</h2>
      <div className="split">
        <div>
          <section className="card pad">
            <h3>1. Verify your email</h3>
            {verified ? <p role="status">✓ {email} verified</p> : (
              <>
                <form className="inline" onSubmit={send}>
                  <input type="email" required placeholder="Email address" aria-label="Email address" value={email} onChange={(e) => { setEmail(e.target.value); setSent(""); }} />
                  <button className="primary">{sent ? "Resend code" : "Send code"}</button>
                </form>
                {sent && (
                  <form className="inline" onSubmit={verify}>
                    <input inputMode="numeric" maxLength="6" required placeholder="6-digit code" aria-label="6-digit code" value={code} onChange={(e) => setCode(e.target.value)} />
                    <button>Verify</button>
                    <small>Demo code: {sent}</small>
                  </form>
                )}
                {error && <p role="alert">{error}</p>}
              </>
            )}
          </section>
          <form id="address" onSubmit={place}>
            <fieldset disabled={!verified} className="card pad">
              <h3>2. Delivery address</h3>
              <div className="fields">
                {FIELDS.map(([label, name, props]) => <label key={name}>{label}<input name={name} required {...props} /></label>)}
              </div>
              <h3>3. Payment</h3>
              <div className="inline">
                {["UPI", "Card", "COD"].map((m, i) => <label key={m} className="radio"><input type="radio" name="payment" value={m} defaultChecked={i === 0} /> {m}</label>)}
              </div>
            </fieldset>
          </form>
        </div>
        <Summary items={items}><button className="lime" form="address" disabled={!verified}>Place order</button></Summary>
      </div>
    </main>
  );
}
