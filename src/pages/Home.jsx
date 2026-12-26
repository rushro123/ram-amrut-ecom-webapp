import { useState } from "react";
import { sellingPrice } from "../admin/price.js";

const LEAF = [["leaf", "Fresh leaf", "It starts with the rounded, green leaflets of the moringa tree."], ["dried", "Dried leaf", "Shade drying prepares the leaves for milling."], ["powder", "Fine powder", "The leaves are milled to a fine, earthy green powder."]];
const STEPS = [["Harvest", "Pick the moringa leaves."], ["Shade dry", "Dry the leaves out of direct sunlight."], ["Grind", "Mill the dried leaves into a fine powder."], ["Pack", "Seal the powder in a resealable pouch."]];
const RECIPES = [["smoothie", "Smoothie", "Blend with banana, mango and oat milk."], ["tea", "Tea", "Whisk into warm water. Add lemon to taste."], ["roti", "Roti", "Mix into the flour before kneading the dough."], ["dal", "Dal", "Stir a little into cooked dal before serving."]];
const QUALITY = [["Lab report", "Batch test results will be linked here when available."], ["Certifications", "Verified certifications will be listed here when available."], ["Customer reviews", "Customer feedback will appear here after launch."]];
const FAQ = [["What’s in the pouch?", "One ingredient: finely milled moringa leaves."], ["What does moringa taste like?", "Earthy and green."], ["How do I store it?", "Keep the pouch sealed, in a cool, dry place away from sunlight."], ["Which pack sizes are available?", "See the sizes listed in the shop."]];

function Section({ id, label, title, intro, tone = "", children }) {
  return (
    <section id={id} className={`wrap ${tone}`}>
      <small>{label}</small>
      <h2>{title}</h2>
      <p>{intro}</p>
      {children}
    </section>
  );
}

const Cards = ({ list }) => (
  <div className="grid">
    {list.map(([img, t, d]) => (
      <article className="card" key={t}>
        {img && <img src={`/img/${img}.jpg`} alt={t} loading="lazy" />}
        <div><h3>{t}</h3><p>{d}</p></div>
      </article>
    ))}
  </div>
);

function Shop({ products, items, setQty }) {
  const [id, setId] = useState(products[0]?.id);
  const [qty, setLocal] = useState(1);
  const p = products.find((x) => x.id === id) || products[0];
  if (!p) return <p>No products yet.</p>;
  const inCart = items.find((i) => i.id === p.id)?.qty || 0;
  const left = p.stock - inCart;
  const n = Math.min(qty, Math.max(left, 1));
  return (
    <div className="split">
      <img className="round" src="/img/pouch.jpg" alt="Moringa Leaf Powder pouch" />
      <div className="card pad">
        <h3>{p.name}</h3>
        <p className="price">₹{sellingPrice(p.price, p.discount)} {p.discount > 0 && <><s>₹{p.price}</s> {p.discount}% off</>}</p>
        <div className="inline">
          {products.map((x) => (
            <button key={x.id} aria-pressed={x.id === p.id} onClick={() => { setId(x.id); setLocal(1); }}>{x.size}</button>
          ))}
        </div>
        <div className="inline">
          <button aria-label="Decrease quantity" disabled={n <= 1} onClick={() => setLocal(n - 1)}>−</button>
          <b>{n}</b>
          <button aria-label="Increase quantity" disabled={n >= left} onClick={() => setLocal(n + 1)}>+</button>
        </div>
        <button className="primary" disabled={left <= 0} onClick={() => { setQty(p.id, inCart + n); window.location.hash = "cart"; }}>
          {p.stock === 0 ? "Out of stock" : left <= 0 ? "All stock is in your cart" : "Add to Cart →"}
        </button>
      </div>
    </div>
  );
}

export default function Home(props) {
  return (
    <main id="top">
      <section className="wrap split hero">
        <div>
          <small>THE BOTANICAL PANTRY</small>
          <h1>A little green goes a long way.</h1>
          <p>Finely milled moringa leaf powder. A simple, earthy addition to the foods you already love.</p>
          <a className="btn" href="#shop">Buy Now →</a>
        </div>
        <img className="round" src="/img/hero.jpg" alt="Moringa leaf powder pouch with fresh leaves" />
      </section>
      <div className="strip"><span>100% MORINGA LEAF</span><span>SHADE-DRIED</span><span>FINELY MILLED</span></div>
      <Section id="story" label="01 / THE INGREDIENT" title="From leaf to powder." intro="Moringa changes form, but there’s still just one ingredient."><Cards list={LEAF} /></Section>
      <Section label="02 / OUR PROCESS" title="Farm to pouch." intro="Four steps, from fresh leaves to a resealable pouch." tone="dark"><Cards list={STEPS.map(([t, d]) => ["", t, d])} /></Section>
      <Section id="recipes" label="03 / IN THE KITCHEN" title="Make it yours." intro="Four easy ways to use moringa in meals and drinks."><Cards list={RECIPES} /></Section>
      <Section id="shop" label="04 / THE PANTRY" title="Shop moringa." tone="pale"><Shop {...props} /></Section>
      <Section id="quality" label="05 / QUALITY & REVIEWS" title="What’s behind the pouch." intro="A place to find batch testing, certifications and customer feedback."><Cards list={QUALITY.map(([t, d]) => ["", t, d])} /></Section>
      <Section id="faq" label="06 / GOOD TO KNOW" title="A few common questions." tone="pale">
        {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
      </Section>
    </main>
  );
}
