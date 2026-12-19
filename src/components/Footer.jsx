import { BRAND } from "../config";
import Reveal from "./Reveal";
import Headline from "./Headline";

export default function Footer() {
  return (
    <footer className="dark foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Reveal as="p" className="eyebrow lime">The Pantry Post</Reveal>
            <Headline text="Recipes in your inbox." />
            <Reveal as="p" className="sub">Moringa recipes and news from {BRAND}.</Reveal>
            <form className="sub-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" aria-label="Email address" />
              <button className="btn lime-btn">Subscribe</button>
            </form>
          </div>
          <div className="cols">
            <div><small className="mono lime">Explore</small><a href="#shop">Shop</a><a href="#story">Our Story</a><a href="#recipes">Recipes</a></div>
            <div><small className="mono lime">Support</small><a href="#top">FAQ</a><a href="#top">Lab report</a></div>
          </div>
        </div>
        <Reveal className="giant" aria-hidden="true">{BRAND}</Reveal>
        <div className="foot-bot">
          <span>© {BRAND}</span>
          <a href="#top" className="lime mono">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
