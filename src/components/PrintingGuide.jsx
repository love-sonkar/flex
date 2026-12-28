import { GUIDE } from '../data/guide';
export default function PrintingGuide() {
  return (
    <section id="guide"><div className="wrap">
      <div className="hd"><span className="eb">Good to Know Before You Print</span><h2>Understanding Your Printing Requirements</h2></div>
      <div className="kg">{GUIDE.map(([t, d], i) => <article className="kc" key={t}><div className="mk" aria-hidden="true">{i + 1}</div><h3>{t}</h3><p>{d}</p></article>)}</div>
    </div></section>
  );
}
