import { MapPin } from 'lucide-react';
import { BIZ, MSG } from '../data/business';
import { waUrl, waLinkProps } from '../utils/whatsapp';
export default function Contact() {
  return (
    <section className="alt" id="contact"><div className="wrap">
      <div className="hd"><span className="eb">Visit &amp; Contact</span><h2>Find Us in Kurud, Chhattisgarh</h2></div>
      <div className="cg">
        <div className="cb"><h3>YUVRAJ ADVERTISING &amp; FLEX PRINTING</h3>
          <address><MapPin size={18} style={{ verticalAlign: '-3px', marginRight: 6 }} aria-hidden="true" />Kurud,<br />Chhattisgarh, India</address>
          <a className="btn ol" href={BIZ.mapUrl} {...waLinkProps}>Get Directions</a>
          <p className="note">Opens our location in Google Maps.</p></div>
        <div className="cb bl"><h3>WhatsApp</h3>
          <a className="tel" href={waUrl()} {...waLinkProps}>{BIZ.display}</a>
          <p>Share your printing type, size, quantity and design details and we will discuss your requirement.</p>
          <a className="btn" href={waUrl(MSG.contact)} {...waLinkProps}>Message Us on WhatsApp</a></div>
      </div>
      <div className="map"><iframe title="YUVRAJ ADVERTISING & FLEX PRINTING on Google Maps" src={BIZ.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
    </div></section>
  );
}
