const ITEMS = [
  ['Creative Designs', 'Visual concepts designed around your message, business, and promotional requirements.'],
  ['Multiple Printing Solutions', 'Printing and advertising categories to support different business and event needs.'],
  ['Local Business Connection', 'Conveniently connect with us for your printing requirements in Kurud, Chhattisgarh.'],
  ['Easy Enquiry Process', 'Discuss your requirements directly through WhatsApp.'],
];
export default function WhyChooseUs() {
  return (
    <section className="dk" id="why"><div className="wrap">
      <div className="hd"><span className="eb">Why Choose Us</span><h2>Creative Ideas, Thoughtful Service, Impressive Results</h2></div>
      <div className="fg">{ITEMS.map(([t, d], i) => <div key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
    </div></section>
  );
}
