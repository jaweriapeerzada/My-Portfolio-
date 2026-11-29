import { SITE } from "@/lib/site";

const SOCIALS = [
  { label: "Behance", short: "Be", href: SITE.social.behance },
  { label: "LinkedIn", short: "in", href: SITE.social.linkedin },
  { label: "Instagram", short: "IG", href: SITE.social.instagram },
  { label: "Shutterstock", short: "Sh", href: SITE.social.shutterstock },
  { label: "X", short: "X", href: SITE.social.x },
  { label: "Pinterest", short: "P", href: SITE.social.pinterest },
  { label: "Fiverr", short: "Fi", href: SITE.social.fiverr },
];

export default function Hero() {
  return (
    <section id="home" className="hero section hero-reference">
      <div className="hero-copy reveal">
        <div className="eyebrow hero-status">
          <span className="availability-dot" aria-hidden="true"></span> Independent designer · Available for select projects
        </div>
        <h1>
          Thoughtful design.
          <br />
          <span className="hero-highlight">Brands that stand apart.</span>
        </h1>
        <p>
          I’m Jaweria, a graphic and UI/UX designer helping ambitious brands show up with clarity through distinctive
          identities, digital experiences, and campaign visuals.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">
            Let’s create something <span aria-hidden="true">↗</span>
          </a>
          <a className="hero-secondary-link" href="#work">
            <span aria-hidden="true">↓</span> Explore selected work
          </a>
        </div>
        <div className="hero-specialties">
          <span>Brand identity</span>
          <i aria-hidden="true"></i>
          <span>UI/UX</span>
          <i aria-hidden="true"></i>
          <span>Campaign design</span>
        </div>
        <div className="hero-socials" aria-label="Social links">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="me noopener" aria-label={s.label}>
              {s.short}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
