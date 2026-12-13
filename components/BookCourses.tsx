"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import duo from "@/assets/img/duo.jpg";
import { booking } from "@/lib/content";
import { Icon } from "./Icons";
import { FadeUp, Item, Stagger, Words, ease } from "./motion";

export default function BookCourses() {
  const [open, setOpen] = useState(2);
  return (
    <section className="book" id="courses">
      <div className="wrap">
        <Words text={booking.title} />
        <FadeUp delay={0.2}><p className="lead">{booking.text}</p></FadeUp>
        <div className="bgrid">
          {/* photo wipes open from the top while easing out of a slight zoom */}
          <motion.div className="ph" initial={{ clipPath: "inset(0 0 100% 0 round 16px)" }} whileInView={{ clipPath: "inset(0 0 0% 0 round 16px)" }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.2, ease }}>
            <motion.div style={{ position: "absolute", inset: 0 }} initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease }}>
              <Image src={duo} alt="Two golfers holding drivers on the course" fill sizes="(max-width: 860px) 100vw, 50vw" />
            </motion.div>
          </motion.div>
          <Stagger className="acc" gap={0.1}>
            {booking.items.map((it, i) => (
              <Item key={it.title} className={`ai${i === open ? " on" : ""}`}>
                <button aria-expanded={i === open} onClick={() => setOpen(i)}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{it.title}</h3>
                  <span className="circ"><Icon name="ar" /></span>
                </button>
                <div className="bd">
                  <div>
                    <div><p>{it.text}</p><a className="btn bo" href="#cta">View Details</a></div>
                    <Image src={it.image} alt="" sizes="176px" />
                  </div>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
        <FadeUp className="end" y={20}><a className="btn by" href="#lessons">Book a Lesson</a></FadeUp>
      </div>
    </section>
  );
}
