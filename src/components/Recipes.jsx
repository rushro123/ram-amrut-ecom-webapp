import { IMG } from "../config";
import { uses } from "../data";
import Reveal from "./Reveal";
import Headline from "./Headline";
import Photo from "./Photo";

export default function Recipes() {
  return (
    <section id="recipes" className="section wrap">
      <Reveal as="p" className="eyebrow">03 / In the kitchen</Reveal>
      <Headline text="Make it yours." />
      <Reveal as="p" className="sub">Four easy ways to use moringa in meals and drinks.</Reveal>
      <div className="grid g4">
        {uses.map((u, i) => (
          <Reveal key={u.t} delay={i * 110} className="card lift">
            <Photo src={IMG[u.k]} alt={u.t} className="card-img short" />
            <div className="card-body"><small className="mono">{u.l}</small><h3>{u.t}</h3><p>{u.d}</p></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
