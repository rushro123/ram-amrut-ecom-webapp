import { useEffect, useState } from "react";
import { BRAND } from "../config";
import { Icon, LEAF } from "./Icons";

export default function Navbar({ cart }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`nav ${scrolled ? "solid" : ""}`}>
      <div className="wrap nav-in">
        <a href="#top" className="logo"><Icon d={LEAF} /> {BRAND}</a>
        <nav className="links">
          <a href="#shop">Shop</a>
          <a href="#story">Our Story</a>
          <a href="#recipes">Recipes</a>
        </nav>
        <a href="#shop" key={cart} className={`bag ${cart ? "pop" : ""}`} aria-label={`Cart, ${cart} items`}>
          <Icon d="M6 8h12l-1 12H7zM9 8a3 3 0 016 0" /> <span>{cart}</span>
        </a>
      </div>
    </header>
  );
}
