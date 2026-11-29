import Image from "next/image";

const TOOLS = [
  { icon: "Ps", cls: "", name: "Adobe Photoshop", text: "Image editing & campaign visuals" },
  { icon: "Ai", cls: "", name: "Adobe Illustrator", text: "Brand identity & vector artwork" },
  { icon: "F", cls: " tool-icon-figma", name: "Figma", text: "UI/UX, prototyping & web design" },
  { icon: "✦", cls: " tool-icon-design", name: "Visual design", text: "Layout, typography & art direction" },
];

export default function About() {
  return (
    <section id="about" className="section about-me">
      <div className="about-layout">
        <div className="about-visual reveal">
          <div className="about-photo-frame">
            <Image
              src="/profile-branding.png"
              alt="Jaweria Peerzada, graphic and UI/UX designer"
              width={768}
              height={768}
              sizes="(max-width: 900px) 90vw, 440px"
            />
          </div>
        </div>
        <div className="about-content">
          <p className="about-kicker reveal">
            <span aria-hidden="true"></span> 05 — A little about me
          </p>
          <h2 className="reveal">
            Hey, I’m Jaweria.
            <br />
            I make <span>ideas feel real.</span>
          </h2>
          <p className="about-intro reveal">
            I’m a graphic and UI/UX designer who loves making things feel clear, considered, and memorable. I help turn
            early ideas into thoughtful brand identities, useful digital experiences, and campaign visuals people want to
            spend time with.
          </p>
          <p className="about-intro reveal">
            My process brings strategy and craft together: understand the goal, find the right visual direction, then
            refine the details until everything feels like it belongs.
          </p>
          <div className="about-tools reveal">
            <div className="about-tools-heading">
              <div>
                <p className="kicker">My creative toolkit</p>
                <h3>Tools &amp; strengths</h3>
              </div>
              <span className="about-tools-mark" aria-hidden="true">✳</span>
            </div>
            <div className="tool-list">
              {TOOLS.map((t) => (
                <article key={t.name} className="tool-row">
                  <span className={`tool-icon${t.cls}`} aria-hidden="true">{t.icon}</span>
                  <div className="tool-info">
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.text}</span>
                    </div>
                    <span className="tool-track" aria-hidden="true"><i></i></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
