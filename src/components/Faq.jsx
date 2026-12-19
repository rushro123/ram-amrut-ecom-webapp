import { useState } from "react";
import { faqs } from "../data";
import Reveal from "./Reveal";
import Headline from "./Headline";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq-bg">
      <div className="section wrap faq">
        <div>
          <Reveal as="p" className="eyebrow">06 / Good to know</Reveal>
          <Headline text="A few common questions." />
        </div>
        <Reveal className="acc">
          {faqs.map((f, i) => (
            <div key={f.q} className={`acc-item ${open === i ? "open" : ""}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {f.q}<span className="pm" />
              </button>
              <div className="acc-body"><p>{f.a}</p></div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
