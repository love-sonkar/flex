import { useCallback, useEffect, useRef, useState } from 'react';
import { PORTFOLIO } from '../data/portfolio';
import { MSG } from '../data/business';
import { waUrl, waLinkProps } from '../utils/whatsapp';
export default function Portfolio() {
  const [cur, setCur] = useState(null);
  const lastFocus = useRef(null);
  const closeBtn = useRef(null);
  const n = PORTFOLIO.length;
  const open = (i, el) => { lastFocus.current = el; setCur(i); };
  const close = useCallback(() => { setCur(null); lastFocus.current?.focus(); }, []);
  useEffect(() => {
    if (cur === null) return;
    document.body.style.overflow = 'hidden'; closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setCur((c) => (c + 1) % n);
      if (e.key === 'ArrowLeft') setCur((c) => (c - 1 + n) % n);
    };
    addEventListener('keydown', onKey);
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [cur, close, n]);
  const p = cur === null ? null : PORTFOLIO[cur];
  return (
    <section className="alt" id="work"><div className="wrap">
      <div className="hd"><span className="eb">Our Work</span><h2>A Look at Our Printing and Design Work</h2><p>Designs and prints created for businesses, events and celebrations. Tap any image to view it larger.</p></div>
      <div className="mas">
        {PORTFOLIO.map((it, i) => (
          <button className="pf-item" key={it.id} onClick={(e) => open(i, e.currentTarget)} aria-label={`View ${it.title}`}>
            <img src={it.image} alt={it.alt} loading="lazy" style={{ aspectRatio: it.ratio }} />
            <span>{it.title}</span>
          </button>
        ))}
      </div>
      <p style={{ marginTop: 30 }}><a className="btn or" href={waUrl(MSG.portfolio)} {...waLinkProps}>Get a Design Like This</a></p>
      {p && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.target === e.currentTarget && close()}>
          <button ref={closeBtn} className="lbx" onClick={close} aria-label="Close preview">×</button>
          <button className="lbn l" onClick={() => setCur((cur - 1 + n) % n)} aria-label="Previous image">‹</button>
          <button className="lbn r" onClick={() => setCur((cur + 1) % n)} aria-label="Next image">›</button>
          <figure><img src={p.image} alt={p.alt} /><figcaption>{p.title}</figcaption></figure>
        </div>
      )}
    </div></section>
  );
}
