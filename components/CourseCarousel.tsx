"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { courses, coursesIntro } from "@/lib/content";
import { Icon } from "./Icons";
import { FadeUp, Parallax, Words, kinds } from "./motion";

export default function CourseCarousel() {
  const [active, setActive] = useState(3);
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);

  // Park the open card on the right half (desktop) or near the left edge (mobile).
  const place = useCallback((smooth: boolean) => {
    const t = track.current, c = cards.current[active];
    if (!t || !c) return;
    const vw = window.innerWidth;
    const target = vw > 900 ? c.offsetLeft - Math.max(vw * 0.5, vw - c.offsetWidth - 40) : c.offsetLeft - 20;
    t.scrollTo({ left: Math.max(0, target), behavior: smooth ? "smooth" : "auto" });
  }, [active]);

  useEffect(() => {
    const a = setTimeout(() => place(true), 60);
    const b = setTimeout(() => place(true), 600); // again once the width transition settles
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [place]);

  useEffect(() => {
    place(false);
    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = (i: number) => setActive((i + courses.length) % courses.length);

  return (
    <section className="les" id="lessons">
      <motion.div className="track" ref={track} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(active + 1);
          if (e.key === "ArrowLeft") go(active - 1);
        }}>
        {courses.map((c, i) => (
          <motion.button key={c.name} ref={(el) => { cards.current[i] = el; }} className={`lc${i === active ? " on" : ""}`}
            aria-pressed={i === active} onClick={() => go(i)} variants={kinds.left}>
            <span className="im"><Image src={c.image} alt="" fill sizes="(max-width: 900px) 85vw, 40vw" /></span>
            {/* re-keyed on open so the text replays its entrance each time a card is chosen */}
            <motion.span className="t" key={i === active ? "on" : "off"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i === active ? 0.3 : 0 }}>
              <small>{c.parish}</small><h3>{c.name}</h3><p>{c.text}</p>
            </motion.span>
            <span className="circ go"><Icon name="au" /></span>
          </motion.button>
        ))}
      </motion.div>
      <div className="wrap">
        <div className="lfoot">
          <Parallax className="ghost" distance={140} x><span aria-hidden="true">{coursesIntro.ghost}</span></Parallax>
          <div className="txt">
            <Words text={coursesIntro.title} />
            <FadeUp delay={0.25}><p>{coursesIntro.text}</p><a className="btn by" href="#courses">View More</a></FadeUp>
          </div>
          <div className="arrows">
            <motion.button aria-label="Previous course" onClick={() => go(active - 1)} whileTap={{ scale: 0.88, x: -4 }}><Icon name="ar" style={{ transform: "scaleX(-1)" }} /></motion.button>
            <motion.button aria-label="Next course" onClick={() => go(active + 1)} whileTap={{ scale: 0.88, x: 4 }}><Icon name="ar" /></motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
