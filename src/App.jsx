import { useEffect, useState } from "react";
import useStored from "./useStored.js";
import { products as sample } from "./admin/data.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [products] = useStored("products", sample);
  const [cart, setCart] = useStored("cart", []);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    if (hash === "#cart" || hash === "#checkout") window.scrollTo(0, 0);
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  // prices and stock always come from the product list, never from the stored cart
  const items = cart.flatMap((c) => {
    const p = products.find((x) => x.id === c.id);
    const qty = p ? Math.min(c.qty, p.stock) : 0;
    return qty > 0 ? [{ ...p, qty }] : [];
  });
  const setQty = (id, qty) =>
    setCart((old) => [...old.filter((c) => c.id !== id), ...(qty > 0 ? [{ id, qty }] : [])]);
  const count = items.reduce((n, i) => n + i.qty, 0);
  const props = { products, items, setQty, clear: () => setCart([]) };

  return (
    <>
      <Navbar count={count} />
      {hash === "#cart" ? <Cart {...props} /> : hash === "#checkout" ? <Checkout {...props} /> : <Home {...props} />}
      <Footer />
    </>
  );
}
