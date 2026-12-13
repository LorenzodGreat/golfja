"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ease } from "./motion";
import Logo from "./Logo";
import { nav } from "@/lib/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ href }) => { const el = document.querySelector(href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <motion.header className={`nav${scrolled ? " sc" : ""}`} initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease, delay: 0.1 }}>
      <div className="wrap">
        <a className="brand" href="#top" aria-label="GolfJA home"><Logo /></a>
        <nav className={`links${open ? " open" : ""}`}>
          {nav.map((l) => (
            <a key={l.href} href={l.href} className={active === l.href ? "on" : undefined} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div className="acct"><a href="#cta">Sign in</a><a className="btn by" href="#courses">Book Now</a></div>
          <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg className="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
