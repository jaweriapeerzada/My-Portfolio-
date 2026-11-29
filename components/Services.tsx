const SERVICES = [
  { num: "01", icon: "◇", title: "Graphic Design", text: "Campaign graphics, posters, decks, marketing assets — the visuals that do the talking." },
  { num: "02", icon: "◈", title: "UI / UX Design", text: "Responsive websites, landing pages and product interfaces built to feel effortless, not overthought." },
  { num: "03", icon: "◉", title: "Brand Identity", text: "Logos, visual systems and stationery that make your brand instantly recognisable." },
  { num: "04", icon: "♡", title: "Social Media Design", text: "Scroll-stopping posts, carousels and ad creatives built for the feed, not the drafts folder." },
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="section-label reveal">02 — Services</div>
      <div className="section-heading reveal">
        <p className="kicker">What I can do</p>
        <h2>
          Design that helps your brand <span>go off.</span>
        </h2>
      </div>
      <div className="service-grid">
        {SERVICES.map((s) => (
          <article key={s.num} className="service-card reveal">
            <span className="service-card-num">{s.num}</span>
            <span className="service-card-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="service-card-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
