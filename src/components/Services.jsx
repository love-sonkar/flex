import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { waUrl, serviceMessage, waLinkProps } from '../utils/whatsapp';
import Placeholder from './Placeholder';
export default function Services() {
  return (
    <section id="services"><div className="wrap">
      <div className="hd"><span className="eb">Our Services</span><h2>Three Ways to Make Your Brand Stand Out</h2><p>Discover our printing, designing, and advertising solutions for your business and promotional needs.</p></div>
      <div className="sg3">
        {SERVICES.map((s) => (
          <article className="sc" key={s.t}>
            <Placeholder item={{ ...s, label: s.t }} />
            <h3>{s.t}</h3><p>{s.d}</p>
            <a className="lk" href={waUrl(serviceMessage(s.m))} {...waLinkProps} aria-label={`Enquire about ${s.t} on WhatsApp`}>Enquire on WhatsApp <ArrowUpRight size={16} style={{ verticalAlign: '-2px' }} aria-hidden="true" /></a>
          </article>
        ))}
      </div>
    </div></section>
  );
}
