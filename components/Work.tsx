"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FILTERS, projects, type FilterKey } from "@/data/projects";
import { SITE } from "@/lib/site";
import ProjectDetail from "./ProjectDetail";

const byKey = new Map(projects.map((p) => [p.key, p]));

export default function Work() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [current, setCurrent] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [pop, setPop] = useState<string | null>(null);
  const pushed = useRef(false);
  const firstSync = useRef(true);
  const raf = useRef(0);

  const show = useCallback((key: string, animate: boolean) => {
    setCurrent(key);
    cancelAnimationFrame(raf.current);
    if (animate) {
      // mount closed first, then open on the next frames so the CSS transition plays
      raf.current = requestAnimationFrame(() => {
        raf.current = requestAnimationFrame(() => setOpen(true));
      });
    } else {
      setOpen(true);
    }
  }, []);

  // Keep the case-study screen in sync with the URL hash (#project-<key>)
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#project-")) {
        const key = hash.slice("#project-".length);
        if (byKey.has(key)) {
          show(key, !firstSync.current);
          firstSync.current = false;
          return;
        }
      }
      firstSync.current = false;
      cancelAnimationFrame(raf.current);
      setOpen(false);
      pushed.current = false;
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      cancelAnimationFrame(raf.current);
    };
  }, [show]);

  const openProject = (key: string) => {
    const hash = `#project-${key}`;
    if (window.location.hash !== hash) {
      pushed.current = true;
      window.location.hash = hash; // adds a history entry; hashchange opens the screen
    } else {
      show(key, true);
    }
  };

  const close = useCallback(() => {
    if (pushed.current) {
      pushed.current = false;
      window.history.back(); // hashchange closes the screen
    } else {
      if (window.location.hash.startsWith("#project-")) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      setOpen(false);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("detail-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("detail-open");
    };
  }, [open, close]);

  const currentProject = current ? byKey.get(current) : undefined;
  const currentIndex = currentProject ? projects.indexOf(currentProject) : 0;
  let visibleNumber = 0;

  return (
    <>
      <section id="work" className="section work">
        <div className="section-label reveal">04 — Selected Work</div>
        <div className="work-head reveal">
          <div>
            <p className="kicker">A few things I&apos;ve made</p>
            <h2>
              Selected <span>projects.</span>
            </h2>
          </div>
          <a className="text-link" href={SITE.social.behance} target="_blank" rel="noopener">
            View all on Behance ↗
          </a>
        </div>

        <div className="filters reveal" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`filter${filter === f.key ? " active" : ""}`}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {projects.map((p) => {
            const visible = filter === "all" || p.categories.includes(filter);
            if (visible) visibleNumber += 1;
            return (
              <a
                key={p.key}
                className={`project-card reveal${visible ? "" : " hide"}${pop === p.key ? " card-pop" : ""}`}
                data-category={p.categories.join(" ")}
                data-project={p.key}
                href={p.href}
                target="_blank"
                rel="noopener"
                onClick={(e) => {
                  // let ctrl/cmd/shift/middle-click open Behance normally
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  setPop(p.key);
                  setTimeout(() => setPop(null), 180);
                  openProject(p.key);
                }}
              >
                <div className="project-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => e.currentTarget.classList.add("image-missing")}
                  />
                  <span className="project-num">{String(visibleNumber).padStart(2, "0")}</span>
                  <div className="project-hover">
                    <span>View Case Study</span>
                    <b>↗</b>
                  </div>
                </div>
                <div className="project-meta">
                  <span>{p.label}</span>
                  <h3>{p.title}</h3>
                  <b>↗</b>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {currentProject && (
        <ProjectDetail
          project={currentProject}
          index={currentIndex}
          total={projects.length}
          open={open}
          onClose={close}
        />
      )}
    </>
  );
}
