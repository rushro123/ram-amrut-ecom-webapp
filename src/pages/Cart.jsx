import Summary from "../components/Summary.jsx";

export default function Cart({ items, setQty }) {
  return (
    <main className="wrap">
      <h2>Your pantry bag.</h2>
      {!items.length ? <p>Your cart is empty. <a href="#shop">Shop moringa</a></p> : (
        <div className="split">
          <div>
            {items.map((i) => (
              <div className="card pad item" key={i.id}>
                <img src="/img/pouch.jpg" alt="" />
                <b>{i.name}, {i.size}</b>
                <div className="inline">
                  <button aria-label="Decrease quantity" onClick={() => setQty(i.id, i.qty - 1)}>−</button>
                  <b>{i.qty}</b>
                  <button aria-label="Increase quantity" disabled={i.qty >= i.stock} onClick={() => setQty(i.id, i.qty + 1)}>+</button>
                  <button onClick={() => setQty(i.id, 0)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <Summary items={items}><a className="btn lime" href="#checkout">Go to checkout</a></Summary>
        </div>
      )}
    </main>
  );
}
