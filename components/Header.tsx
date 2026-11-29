"use client";

import { useEffect, useRef, useState } from "react";
import { MOBILE_LINKS, NAV_LINKS } from "@/lib/site";

export default function Header() {
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuOpenRef = useRef(false);

  // Mobile menu: body lock + remember state for the scroll handler
  useEffect(() => {
    menuOpenRef.current = menuOpen;
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  // Escape closes the menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Active section in the nav
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (!sections.length) return;
    const update = () => {
      const marker = window.innerHeight * 0.4;
      const ordered = sections
        .map((section) => ({ section, top: section.getBoundingClientRect().top }))
        .sort((a, b) => a.top - b.top);
      let current = ordered[0].section;
      ordered.forEach(({ section, top }) => {
        if (top <= marker) current = section;
      });
      setActive(current.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scrollend", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("scrollend", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Hide / show the navbar while scrolling on mobile
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      if (window.innerWidth > 899) return;
      const y = window.scrollY;
      document.body.classList.toggle("nav-scrolled", y > 24);
      document.body.classList.toggle("nav-hidden", y > last && y > 120 && !menuOpenRef.current);
      last = y;
    };
    const onResize = () => {
      if (window.innerWidth > 899) {
        setMenuOpen(false);
        document.body.classList.remove("nav-hidden");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.body.classList.remove("nav-hidden", "nav-scrolled");
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    menuBtnRef.current?.focus();
  };

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Jaweria home">
          <span className="brand-name">
            <span className="signature-name">Jaweria</span>
            <span className="surname">Peerzada</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "active" : undefined}
              aria-current={active === l.id ? "location" : undefined}
              onClick={() => setActive(l.id)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
        <button
          ref={menuBtnRef}
          className="menu-btn"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-controls="mobileMenu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span>
          <span></span>
        </button>
      </header>

      <div
        className={`mobile-menu${menuOpen ? " open" : ""}`}
        id="mobileMenu"
        aria-hidden={!menuOpen}
        {...(!menuOpen ? { inert: true } : {})}
      >
        <button className="close-menu" type="button" aria-label="Close menu" onClick={closeMenu}>
          ×
        </button>
        {MOBILE_LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setMenuOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
