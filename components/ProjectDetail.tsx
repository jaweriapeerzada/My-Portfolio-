"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  index: number;
  total: number;
  open: boolean;
  onClose: () => void;
};

export default function ProjectDetail({ project, index, total, open, onClose }: Props) {
  const d = project.detail;
  const scrollRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    backRef.current?.focus({ preventScroll: true });
  }, [open, project.key]);

  const count = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div
      className={`project-detail${open ? " open" : ""}`}
      id="projectDetail"
      aria-hidden={!open}
      {...(!open ? { inert: true } : {})}
    >
      <div className="project-detail-top">
        <button ref={backRef} className="project-back" type="button" onClick={onClose}>
          Back to Work
        </button>
        <span className="detail-count">{count}</span>
      </div>
      <div className="project-detail-scroll" ref={scrollRef}>
        <div className="detail-hero">
          <div className="detail-heading">
            <p className="kicker">{d.category}</p>
            <h1>{d.title}</h1>
            <p>{d.intro}</p>
            <a className="btn btn-primary" href={d.behance} target="_blank" rel="noopener">
              View on Behance ↗
            </a>
          </div>
          <div className="detail-image-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.image} alt={d.title} />
          </div>
        </div>
        <div className="detail-info-grid">
          <article>
            <span className="detail-label">The Problem</span>
            <h2>Problem</h2>
            <p>{d.problem}</p>
          </article>
          <article>
            <span className="detail-label">The Solution</span>
            <h2>Solution</h2>
            <p>{d.solution}</p>
          </article>
          <article>
            <span className="detail-label">My Role</span>
            <h2>Role</h2>
            <p>{d.role}</p>
          </article>
        </div>
        <div className="detail-bottom">
          <div>
            <span className="detail-label">Tools &amp; Deliverables</span>
            <p>{d.tools}</p>
          </div>
          <a className="outline-btn" href={d.behance} target="_blank" rel="noopener">
            See full project on Behance ↗
          </a>
        </div>
      </div>
    </div>
  );
}
