import { useState } from 'react';
import { FAQ as ITEMS } from '../data/faq';
export default function FAQ() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="faq"><div className="wrap">
      <div className="hd"><span className="eb">Answers Before You Print</span><h2>Frequently Asked Questions</h2></div>
      <div className="fq">{ITEMS.map(([q, a], i) => (
        <div className={"q" + (open === i ? " open" : "")} key={q}>
          <h3><button id={`qb${i}`} aria-expanded={open === i} aria-controls={`qa${i}`} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><span className="pl" aria-hidden="true" /></button></h3>
          <div className="an" id={`qa${i}`} role="region" aria-labelledby={`qb${i}`}><div><p>{a}</p></div></div>
        </div>))}</div>
    </div></section>
  );
}
