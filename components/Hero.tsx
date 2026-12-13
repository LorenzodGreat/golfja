"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import heroImg from "@/assets/img/hero.jpg";
import avatar from "@/assets/img/avatar.jpg";
import putt from "@/assets/img/putt.jpg";
import { hero } from "@/lib/content";
import { Icon } from "./Icons";
import CountUp from "./CountUp";
import { ease } from "./motion";

// Load choreography: background settles → headline rises → chips and copy → cards slide in.
const line: Variants = { hidden: { y: "105%" }, show: (i: number) => ({ y: "0%", transition: { duration: 1, ease, delay: 0.25 + i * 0.12 } }) };
const fade: Variants = { hidden: { opacity: 0, y: 24 }, show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: d } }) };
const card: Variants = { hidden: { opacity: 0, x: 80, scale: 0.96 }, show: (d: number) => ({ opacity: 1, x: 0, scale: 1, transition: { duration: 1, ease, delay: d } }) };

export default function Hero() {
  const [hole, setHole] = useState(1);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 180]);      // background drifts slower than the page
  const fgY = useTransform(scrollY, [0, 900], [0, -60]);
  const fgOpacity = useTransform(scrollY, [0, 600], [1, 0.2]);

  return (
    <section className="hero" id="top">
      <motion.div className="bgm" style={{ y: bgY }} initial={{ scale: 1.18 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease }}>
        <Image src={heroImg} alt="" fill priority sizes="100vw" placeholder="blur" />
      </motion.div>

      <motion.div className="wrap" style={{ y: fgY, opacity: fgOpacity }} initial="hidden" animate="show">
        <h1>
          {hero.title.map((t, i) => (
            <span className="ln" key={t}><motion.span variants={line} custom={i}>{t}</motion.span></span>
          ))}
        </h1>

        <div className="holes" role="group" aria-label="Choose a hole">
          {hero.holes.map((h, i) => (
            <motion.button key={h} variants={fade} custom={0.7 + i * 0.08} className={i === hole ? "on" : undefined}
              aria-pressed={i === hole} onClick={() => setHole(i)} whileHover={{ x: 4 }} whileTap={{ scale: 0.94 }}>
              {h}
            </motion.button>
          ))}
        </div>

        <div className="hl">
          <motion.p variants={fade} custom={0.85}>{hero.text}</motion.p>
          <motion.div className="row" variants={fade} custom={1}>
            <a className="btn by" href="#courses">Book a Tee Time</a><a className="btn gb" href="#lessons">Find Golf Lessons</a>
          </motion.div>
        </div>

        <div className="cards">
          <motion.div className="gc c1" variants={card} custom={1.05}>
            <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.2 }} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="pill">Skill Improvement</span>
                <span style={{ fontSize: 13 }}>{hero.player.skill} <span style={{ color: "var(--y)" }}>↑</span></span>
              </div>
              <div className="who">
                <Image src={avatar} alt="" width={34} height={34} />
                <div style={{ flex: 1 }}><b>{hero.player.name}</b><small>{hero.player.meta}</small></div>
                <svg className="ic" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" /></svg>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 8 }}>
                <div>
                  <small style={{ fontSize: 11 }}><span style={{ color: "var(--y)" }}>{hero.player.change}</span> from last month</small>
                  <div className="big">{hero.player.rating} <small style={{ fontSize: 12, opacity: 0.7 }}>(Rating)</small></div>
                </div>
                <span className="circ" style={{ width: 34, height: 34, border: "1.5px solid #fff" }}><Icon name="au" style={{ width: 14 }} /></span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="gc c2" variants={card} custom={1.2}>
            <div className="im">
              <motion.div style={{ position: "absolute", inset: 0 }} initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease, delay: 1.2 }}>
                <Image src={putt} alt="Golfer lining up a putt at the hole" fill sizes="200px" />
              </motion.div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", padding: "6px 4px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}><span className="pill">{hero.card.tag}</span><span className="ib">!</span></div>
              <h3>{hero.card.title}</h3>
              <p>{hero.card.text}</p>
            </div>
          </motion.div>

          <motion.div className="gc c3" variants={card} custom={1.35}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}><span className="pill">Performance Data</span><span className="ib">!</span></div>
            <div className="gauge">
              <svg viewBox="0 0 120 120">
                <defs>
                  <mask id="gaugeMask">
                    {/* the mask's stroke grows clockwise, uncovering the yellow ticks */}
                    <motion.circle cx="60" cy="60" r="52" fill="none" stroke="#fff" strokeWidth="14"
                      initial={{ pathLength: 0 }} animate={{ pathLength: hero.satisfaction / 100 }}
                      transition={{ duration: 1.8, ease, delay: 1.6 }} />
                  </mask>
                </defs>
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="10" strokeDasharray="2 3" pathLength={290} />
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--y)" strokeWidth="10" strokeDasharray="2 3" pathLength={290} mask="url(#gaugeMask)" />
              </svg>
              <div><b><CountUp to={hero.satisfaction} duration={1800} delay={1600} /><small style={{ fontSize: 14, opacity: 1 }}>%</small></b><small>Player Satisfaction</small></div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <b style={{ fontWeight: 500, lineHeight: 1.2 }}>Player<br />Satisfaction</b>
              <span className="circ" style={{ width: 34, height: 34, border: "1.5px solid #fff" }}><Icon name="au" style={{ width: 14 }} /></span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
