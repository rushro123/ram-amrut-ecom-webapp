import { quality } from "../data";
import Reveal from "./Reveal";
import Headline from "./Headline";
import { Icon } from "./Icons";

export default function Quality() {
  return (
    <section className="section wrap">
      <Reveal as="p" className="eyebrow">05 / Quality &amp; reviews</Reveal>
      <Headline text="What’s behind the pouch." />
      <Reveal as="p" className="sub">A place to find batch testing, certifications and customer feedback.</Reveal>
      <div className="grid g3">
        {quality.map((q, k) => (
          <Reveal key={q.t} delay={k * 120} className="card pad lift">
            <h3 className="inline"><Icon d={q.i} /> {q.t}</h3>
            <small className="mono">{q.ph}</small>
            <p>{q.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
