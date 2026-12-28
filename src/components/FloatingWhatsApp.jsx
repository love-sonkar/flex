import { MSG } from '../data/business';
import { waUrl, waLinkProps } from '../utils/whatsapp';
export default function FloatingWhatsApp() {
  return (
    <a className="fw" href={waUrl(MSG.hero)} {...waLinkProps} aria-label="Chat on WhatsApp"><span>Chat on WhatsApp</span>
      <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11 19.8L3 29l6.4-2A13 13 0 1 0 16 3zm0 2.4a10.6 10.6 0 1 1-5.5 19.7l-.4-.2-3.8 1.2 1.2-3.7-.3-.4A10.6 10.6 0 0 1 16 5.4zm-4 5.3c-.3 0-.7.1-1 .5-.4.4-1.3 1.2-1.3 3s1.3 3.5 1.5 3.7c.2.3 2.6 4.1 6.4 5.6 3.2 1.2 3.8 1 4.5.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5l-2.600-1.200c-.3-.1-.6-.2-.9.2l-1.100 1.400c-.2.3-.5.3-.9.1-.4-.2-1.600-.6-3-1.900-1.100-1-1.900-2.300-2.100-2.700-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.5 0-.6l-1.200-2.900c-.3-.7-.6-.6-.9-.6z" /></svg>
    </a>
  );
}
