import { IMG, PRICE } from "../config";
import Reveal from "./Reveal";
import Headline from "./Headline";
import Photo from "./Photo";
import { Arrow } from "./Icons";

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <Reveal as="p" className="eyebrow"><i className="dot" /> The botanical pantry</Reveal>
        <Headline as="h1" text="A little green goes a long way." className="display" />
        <Reveal as="p" delay={500} className="lead">
          Finely milled moringa leaf powder. A simple, earthy addition to the foods you already love.
        </Reveal>
        <Reveal delay={650} className="cta-row">
          <a href="#shop" className="btn">Buy Now <Arrow /></a>
          <div className="price"><strong>{PRICE}</strong><small>Moringa leaf powder</small></div>
        </Reveal>
      </div>
      <Reveal delay={250} className="hero-img">
        <Photo src={IMG.hero} alt="Moringa leaf powder pouch" />
      </Reveal>
    </section>
  );
}
