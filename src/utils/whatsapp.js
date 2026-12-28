import { BIZ } from '../data/business';
/** Single source for every WhatsApp link. */
export const waUrl = (message) => `https://wa.me/${BIZ.phone}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
export const serviceMessage = (name) => `Namaste, mujhe ${name} ke liye enquiry karni hai.`;
export const waLinkProps = { target: '_blank', rel: 'noopener noreferrer' };
