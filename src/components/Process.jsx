import { steps } from "../data";
import Reveal from "./Reveal";
import Headline from "./Headline";
import { Icon } from "./Icons";

export default function Process() {
  return (
    <section className="dark">
      <div className="section wrap">
        <Reveal as="p" className="eyebrow lime">02 / Our process</Reveal>
        <Headline text="Farm to pouch." />
        <Reveal as="p" className="sub">Four steps, from fresh leaves to a resealable pouch.</Reveal>
        <div className="grid g4">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 130} className="step">
              <span className="ico"><Icon d={s.i} /></span>
              <small className="mono lime">Step 0{i + 1}</small>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
