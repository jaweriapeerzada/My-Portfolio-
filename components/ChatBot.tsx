"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { WA_BOT_LINK } from "@/lib/site";

type Msg = { id: number; from: "bot" | "user"; content: ReactNode };

const wa = (
  <a href={WA_BOT_LINK} target="_blank" rel="noopener">
    WhatsApp Jaweria
  </a>
);

const answers: Record<string, ReactNode> = {
  services:
    "Jaweria offers:\n• Graphic Design (posters, decks, campaigns)\n• UI/UX Design (websites, apps, landing pages)\n• Brand Identity (logos, visual systems)\n• Social Media Design (posts, carousels, ads)",
  work: "You can browse selected projects in the Work section. Tap any card for the case study, or filter by Graphic, UI/UX, Branding or Campaigns.",
  process:
    "The process is simple: Discover → Explore → Design → Refine. You get clear directions first, then polished, ready-to-use files.",
  reviews:
    "Clients describe Jaweria as fast, communicative and detail-focused. Read their words in the Reviews section.",
  pricing:
    "Pricing depends on the project size and deliverables. Share a few details through the contact form or message on WhatsApp for a quote.",
  hire: (
    <>
      Great! The quickest way is WhatsApp. You can also fill in the contact form and you&apos;ll get a reply by email.
      {"\n"}
      {wa}
    </>
  ),
  contact: (
    <>
      You can reach Jaweria here:{"\n"}• {wa}
      {"\n"}• The contact form at the bottom of the page{"\n"}• Behance and LinkedIn links in the Contact section
    </>
  ),
  hello: "Hi! I'm here to help you find your way around. What would you like to know?",
  fallback: (
    <>
      I&apos;m not sure about that one. I can tell you about services, projects, process, pricing or how to get in touch.
      For anything else, {wa} directly.
    </>
  ),
};

const keys: [string, RegExp][] = [
  ["pricing", /price|cost|rate|quote|budget|how much|charge/],
  ["hire", /hire|book|start|work with|order|available|project idea/],
  ["contact", /contact|reach|email|whatsapp|phone|call|number|message/],
  ["services", /service|offer|do you do|logo|brand|ui|ux|social|poster|design/],
  ["work", /work|portfolio|project|sample|example|case/],
  ["process", /process|how.*work|steps|timeline|deliver/],
  ["reviews", /review|client|testimonial|feedback/],
  ["hello", /^(hi|hello|hey|salam|assalam)/],
];

const chips: [string, string][] = [
  ["What do you offer?", "services"],
  ["See her work", "work"],
  ["Pricing", "pricing"],
  ["Hire Jaweria", "hire"],
  ["Contact", "contact"],
];

function match(text: string) {
  const t = text.toLowerCase().trim();
  for (const [k, re] of keys) if (re.test(t)) return k;
  return "fallback";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const idRef = useRef(0);
  const started = useRef(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const add = (from: Msg["from"], content: ReactNode) =>
    setMessages((m) => [...m, { id: ++idRef.current, from, content }]);

  useEffect(() => {
    if (!open) return;
    if (!started.current) {
      started.current = true;
      add("bot", "Hi, I'm Jaweria's assistant 👋 Ask me anything about her services, projects or how to hire her.");
    }
    inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const ask = (label: string, key: string) => {
    add("user", label);
    setTimeout(() => add("bot", answers[key] ?? answers.fallback), 350);
  };

  return (
    <>
      <button
        className="bot-fab"
        id="botFab"
        type="button"
        aria-label="Open chat assistant"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5v-8Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="9.5" r="1.1" fill="currentColor" />
          <circle cx="15" cy="9.5" r="1.1" fill="currentColor" />
        </svg>
      </button>

      <section className={`bot${open ? " open" : ""}`} id="bot" aria-label="Chat assistant" aria-hidden={!open}>
        <header className="bot-head">
          <span className="bot-avatar">J</span>
          <div>
            <strong>Jaweria&apos;s Assistant</strong>
            <small>Here to guide you around</small>
          </div>
          <button className="bot-close" type="button" aria-label="Close chat" onClick={() => setOpen(false)}>
            ×
          </button>
        </header>
        <div className="bot-body" ref={bodyRef} aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`msg ${m.from === "user" ? "user-msg" : "bot-msg"}`}>
              {m.content}
            </div>
          ))}
        </div>
        <div className="bot-chips">
          {chips.map(([label, key]) => (
            <button key={key} type="button" onClick={() => ask(label, key)}>
              {label}
            </button>
          ))}
        </div>
        <form
          className="bot-form"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            const t = text.trim();
            if (!t) return;
            setText("");
            ask(t, match(t));
          }}
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a question…"
            aria-label="Type your question"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" aria-label="Send">
            ↑
          </button>
        </form>
      </section>
    </>
  );
}
