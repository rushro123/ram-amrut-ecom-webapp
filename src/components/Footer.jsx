import { useState } from "react";

export default function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="dark wrap">
      <div className="split">
        <div>
          <small>THE PANTRY POST</small>
          <h2>Recipes in your inbox.</h2>
          <p>Moringa recipes and news from [Brand Name].</p>
          {done ? <p role="status">Demo only: your email was not saved.</p> : (
            <form className="inline" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
              <input type="email" required placeholder="Email address" aria-label="Email address" />
              <button className="lime">Subscribe</button>
            </form>
          )}
        </div>
        <nav className="links"><a href="#shop">Shop</a><a href="#story">Our Story</a><a href="#recipes">Recipes</a><a href="#faq">FAQ</a><a href="#quality">Lab report</a></nav>
      </div>
      <div className="big">[Brand Name]</div>
      <p>© [Brand Name] · <a href="#top">Back to top ↑</a></p>
    </footer>
  );
}
