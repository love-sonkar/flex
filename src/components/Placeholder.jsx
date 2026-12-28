/** Image slot. If item.image is set it renders the real image; otherwise a clearly labelled placeholder. */
export default function Placeholder({ item, ratio, extra }) {
  const alt = item.alt || item.label || 'Placeholder';
  return (
    <div className="ph" style={{ '--c': item.tone || '#ddd', '--r': ratio || item.ratio || '4/3' }}>
      {item.image ? <img src={item.image} alt={alt} loading="lazy" style={{ objectPosition: item.pos || "center" }} /> : (<>
        <i role="img" aria-label={alt} style={{ '--p': item.pat || 'repeating-linear-gradient(135deg,transparent 0 18px,#ffffff30 18px 20px)' }} />
        {extra}<em>PLACEHOLDER{item.label ? ' · ' + item.label.toUpperCase() : ''}</em>
      </>)}
    </div>
  );
}
