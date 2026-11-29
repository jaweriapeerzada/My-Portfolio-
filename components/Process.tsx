import { Fragment } from "react";

const STEPS = [
  { num: "01", title: "Discover", text: "Understand the goal, audience, references and what success should look like." },
  { num: "02", title: "Explore", text: "Build directions, visual ideas and structure before polishing the final concept." },
  { num: "03", title: "Design", text: "Turn the strongest direction into a clean, consistent and purposeful visual system." },
  { num: "04", title: "Refine", text: "Review, improve the details and prepare final assets ready to use." },
];

function Arrow() {
  return (
    <span className="process-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Process() {
  return (
    <section id="process" className="section process">
      <div className="section-label reveal">03 — My Process</div>
      <div className="section-heading reveal">
        <p className="kicker">From idea to final design</p>
        <h2>
          A simple process. <span>Better results.</span>
        </h2>
      </div>
      <div className="process-grid">
        {STEPS.map((s, i) => (
          <Fragment key={s.num}>
            {i > 0 && <Arrow />}
            <article className="process-step reveal">
              <span>{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
