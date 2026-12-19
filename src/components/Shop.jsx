import { useState } from "react";
import { IMG, PRICE } from "../config";
import { sizes } from "../data";
import Reveal from "./Reveal";
import Headline from "./Headline";
import Photo from "./Photo";
import { Arrow } from "./Icons";

export default function Shop({ onAdd }) {
  const [size, setSize] = useState(sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const add = () => {
    onAdd(qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <section id="shop" className="sage">
      <div className="section wrap">
        <Reveal as="p" className="eyebrow">04 / The pantry</Reveal>
        <Headline text="Shop moringa." />
        <div className="shop">
          <Reveal className="card shop-img">
            <Photo src={IMG.pouch} alt="Moringa leaf powder pouch" className="card-img tall" />
            <div className="card-body"><small className="mono">Single ingredient</small><h3>Moringa Leaf Powder</h3></div>
          </Reveal>
          <Reveal delay={150} className="buy">
            <small className="mono">The original</small>
            <h3 className="buy-title">Moringa Leaf Powder</h3>
            <p>Earthy, finely milled moringa for everyday cooking.</p>
            <strong className="buy-price">{PRICE}</strong>
            <span className="label">Pack size</span>
            <div className="sizes">
              {sizes.map((s) => (
                <button key={s} className={size === s ? "on" : ""} onClick={() => setSize(s)} aria-pressed={size === s}>{s}</button>
              ))}
            </div>
            <div className="qty-row">
              <span className="label">Quantity</span>
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
              </div>
            </div>
            <button className={`btn wide ${added ? "done" : ""}`} onClick={add}>
              {added ? `Added ${qty} × ${size}` : <>Add to Cart <Arrow /></>}
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
