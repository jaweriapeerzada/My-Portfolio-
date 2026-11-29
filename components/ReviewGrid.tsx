"use client";

import { useState } from "react";

const REVIEWS = [
  { text: "Jaweria understood our brand instantly. The identity she designed felt premium without losing the warmth we wanted.", initials: "SA", name: "Sana Ahmed", role: "Founder, Twafuq Almasiya" },
  { text: "Fast, communicative and genuinely talented. Our social campaign performance jumped after the redesign.", initials: "HR", name: "Hamza Raza", role: "Marketing Lead, Nefa Water" },
  { text: "She turned a messy brief into a clean, usable UI system in days. Genuinely one of the best design handoffs I've had.", initials: "MK", name: "Maria Khan", role: "Product Manager, Roomify" },
  { text: "Attention to detail is unmatched. Every asset felt like it belonged to the same considered brand world.", initials: "OS", name: "Omar Siddiqui", role: "Creative Director, House of Sound" },
];

export default function ReviewGrid() {
  const [active, setActive] = useState<number | null>(null);
  const toggle = (i: number) => setActive((a) => (a === i ? null : i));

  return (
    <div className="review-grid">
      {REVIEWS.map((r, i) => (
        <article
          key={r.name}
          className={`review-card reveal${active === i ? " active" : ""}${active !== null && active !== i ? " blurred" : ""}`}
          tabIndex={0}
          onClick={() => toggle(i)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle(i);
            }
          }}
        >
          <span className="review-quote">“</span>
          <p>{r.text}</p>
          <div className="review-person">
            <span className="review-avatar">{r.initials}</span>
            <div>
              <strong>{r.name}</strong>
              <small>{r.role}</small>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
