import { SITE } from "@/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-card reveal">
        <div className="contact-intro">
          <div className="section-label">08 — Contact</div>
          <p className="kicker">Have a project in mind?</p>
          <h2>
            Let&apos;s create something <span>beautiful.</span>
          </h2>
          <p className="contact-copy">
            For freelance design, UI/UX projects, brand visuals or a creative collaboration, I&apos;d love to hear what
            you&apos;re working on.
          </p>
          <div className="contact-actions">
            <a className="outline-light" href={SITE.social.behance} target="_blank" rel="noopener">
              Behance ↗
            </a>
            <a className="outline-light" href={SITE.social.linkedinContact} target="_blank" rel="noopener">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <form action="https://api.web3forms.com/submit" method="POST" className="contact-form">
          <input type="hidden" name="access_key" value={SITE.web3formsKey} />

          <div>
            <label htmlFor="contact-name" className="form-label">Enter your Name</label>
            <input id="contact-name" type="text" name="name" required placeholder="Your Name" autoComplete="name" className="form-field" />
          </div>

          <div>
            <label htmlFor="contact-email" className="form-label">Your Email Address</label>
            <input id="contact-email" type="email" name="email" required placeholder="yourname@example.com" autoComplete="email" className="form-field" />
          </div>

          <div>
            <label htmlFor="contact-message" className="form-label">Project Idea &amp; Details</label>
            <textarea id="contact-message" name="message" required rows={4} placeholder="Tell me about your project idea..." className="form-field"></textarea>
          </div>

          <button type="submit" className="contact-submit">Send Message ↗</button>
        </form>
      </div>
    </section>
  );
}
