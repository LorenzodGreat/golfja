"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { sessions } from "@/lib/content";
import { Icon } from "./Icons";
import { FadeUp, kinds } from "./motion";

export default function Sessions() {
  const [active, setActive] = useState(1);
  const hover = (i: number) => { if (window.matchMedia("(hover: hover)").matches) setActive(i); };
  return (
    <section className="ses" id="sessions">
      <div className="wrap">
        <div className="shead">
          <FadeUp><span className="tag" style={{ opacity: 0.6 }}>Lesson</span></FadeUp>
          <FadeUp className="sh2"><h2>{sessions.title[0]} <span>{sessions.title[1]}</span></h2></FadeUp>
          <FadeUp className="srow" delay={0.3}>
            <p>{sessions.text}</p>
            <a className="btn bw" href="#courses">View Details</a>
          </FadeUp>
        </div>
        <motion.div className="scards" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}>
          {sessions.items.map((s, i) => (
            <motion.div key={s.title} className={`sc${i === active ? " on" : ""}`} tabIndex={0} variants={kinds.up}
              onMouseEnter={() => hover(i)} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
              <div className="n">{String(i + 1).padStart(2, "0")}</div>
              <div className="card">
                <div className="ph"><Image src={s.image} alt="" fill sizes="(max-width: 900px) 300px, 30vw" /></div>
                <h3>{s.title}</h3>
                <span className="circ"><Icon name="au" /></span>
                <span className="lab">{sessions.label}</span>
                <p className="d">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
