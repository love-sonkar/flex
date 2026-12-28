import { NAV } from '../data/navigation';
import { BIZ } from '../data/business';
import { waUrl, waLinkProps } from '../utils/whatsapp';
export default function Footer() {
  return (
    <footer><div className="wrap"><div className="ft">
      <div><b className="sg" style={{ fontSize: 20 }}>YUVRAJ ADVERTISING &amp; FLEX PRINTING</b><p className="tg">Your Ideas. Our Creativity. Printed to Impress.</p><p>Kurud, Chhattisgarh, India.</p></div>
      <div><h3>Explore</h3><ul>{NAV.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}<li><a href={waUrl()} {...waLinkProps}>WhatsApp</a></li></ul></div>
      <div><h3>Contact</h3><ul><li><a href={waUrl()} {...waLinkProps}>WhatsApp: {BIZ.display}</a></li><li><a href="#contact">Kurud, Chhattisgarh</a></li></ul></div>
    </div><p className="cp">© 2026 YUVRAJ ADVERTISING &amp; FLEX PRINTING. All Rights Reserved.</p></div></footer>
  );
}
