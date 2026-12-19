import { IMG } from "../config";
import { stages } from "../data";
import Reveal from "./Reveal";
import Headline from "./Headline";
import Photo from "./Photo";

export default function Ingredient() {
  return (
    <section id="story" className="section wrap">
      <Reveal as="p" className="eyebrow">01 / The ingredient</Reveal>
      <Headline text="From leaf to powder." />
      <Reveal as="p" className="sub">Moringa changes form, but there’s still just one ingredient.</Reveal>
      <div className="grid g3">
        {stages.map((s, i) => (
          <Reveal key={s.n} delay={i * 120} className="card lift">
            <Photo src={IMG[s.k]} alt={s.t} className="card-img" />
            <div className="card-body"><small className="mono">/ {s.n}</small><h3>{s.t}</h3><p>{s.d}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
