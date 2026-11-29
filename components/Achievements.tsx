import type { ReactNode } from "react";

const sw = { strokeWidth: 1.4 } as const;
const round = { strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ICONS: Record<string, ReactNode> = {
  shield: (
    <>
      <path d="M12 2 4 5v6c0 5 3.4 8.7 8 9 4.6-.3 8-4 8-9V5l-8-3Z" stroke="currentColor" {...sw} />
      <path d="m9 12 2 2 4-4" stroke="currentColor" {...sw} {...round} />
    </>
  ),
  cert: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" {...sw} />
      <path d="M8 20l1.5-3M16 20l-1.5-3M7 9h10M7 12.5h6" stroke="currentColor" {...sw} strokeLinecap="round" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" stroke="currentColor" {...sw} />
      <path d="M12 7v5l3 2" stroke="currentColor" {...sw} strokeLinecap="round" />
    </>
  ),
  globe: (
    <>
      <path d="M12 3v18M4 8h16M4 16h16" stroke="currentColor" {...sw} strokeLinecap="round" />
      <circle cx="12" cy="12" r="9" stroke="currentColor" {...sw} />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="8" width="16" height="11" rx="2" stroke="currentColor" {...sw} />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" stroke="currentColor" {...sw} />
    </>
  ),
  face: (
    <>
      <circle cx="12" cy="12" r="9" stroke="currentColor" {...sw} />
      <path d="M9 9h.01M15 9h.01M8 15c1-1.5 2.5-2 4-2s3 .5 4 2" stroke="currentColor" {...sw} strokeLinecap="round" />
    </>
  ),
  window: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" {...sw} />
      <path d="M3 9h18M7 13h4" stroke="currentColor" {...sw} strokeLinecap="round" />
    </>
  ),
};

type Item = { tag: string; tagClass: string; icon: keyof typeof ICONS; kind: string; title: string; date: string };

const ITEMS: Item[] = [
  { tag: "Badge", tagClass: "tag-badge", icon: "shield", kind: "Course", title: "Introduction to Cybersecurity", date: "Issued Sep 14, 2026" },
  { tag: "Certificate", tagClass: "tag-cert", icon: "cert", kind: "Course", title: "Introduction to Cybersecurity", date: "Issued Sep 14, 2026" },
  { tag: "Achievement", tagClass: "tag-achv", icon: "clock", kind: "Module", title: "Resource Specialist", date: "Issued Sep 14, 2026" },
  { tag: "Achievement", tagClass: "tag-achv", icon: "globe", kind: "Module", title: "Network Defense", date: "Issued Sep 14, 2026" },
  { tag: "Achievement", tagClass: "tag-achv", icon: "lock", kind: "Module", title: "System Safeguards", date: "Issued Sep 14, 2026" },
  { tag: "Achievement", tagClass: "tag-achv", icon: "face", kind: "Module", title: "Threat Analysis", date: "Issued Sep 14, 2026" },
  { tag: "Achievement", tagClass: "tag-achv", icon: "window", kind: "Module", title: "Cybersecurity Administration", date: "Issued Sep 14, 2026" },
  { tag: "Badge", tagClass: "tag-badge", icon: "shield", kind: "Exam", title: "Network Technician Career Path", date: "Issued Feb 06, 2026" },
  { tag: "Certificate", tagClass: "tag-cert", icon: "cert", kind: "Exam", title: "Network Technician Career Path", date: "Issued Feb 06, 2026" },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="section-label reveal">07 — Certificates &amp; Badges</div>
      <div className="section-heading reveal">
        <p className="kicker">Always learning, never settling</p>
        <h2>
          Receipts for the <span>glow-up.</span>
        </h2>
      </div>
      <div className="achv-grid">
        {ITEMS.map((a, i) => (
          <article key={i} className="achv-card reveal">
            <span className={`achv-tag ${a.tagClass}`}>{a.tag}</span>
            <svg className="achv-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {ICONS[a.icon]}
            </svg>
            <small>{a.kind}</small>
            <h3>{a.title}</h3>
            <span className="achv-date">{a.date}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
