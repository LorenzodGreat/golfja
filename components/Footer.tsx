"use client";
import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import scene from "@/assets/img/footer.jpg";
import { cta, footerLinks, site } from "@/lib/content";
import Logo from "./Logo";
import { FadeUp, Words, ease } from "./motion";

// On wide screens the CTA, columns and bar are positioned over the photo (percentages of
// its height) so the wordmark sits where the design puts it. Below 900px they stack.
export default function Footer() {
  const [msg, setMsg] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem("email") as HTMLInputElement;
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    // TODO: send the address to your mailing-list provider here.
    setMsg(ok ? "Thanks! You're on the list." : "Please enter a valid email address.");
    if (ok) input.value = "";
  };
  return (
    <footer className="foot" id="cta">
      <div className="cta">
        <Words text={cta.title} />
        <FadeUp delay={0.2}><p className="lead">{cta.text}</p></FadeUp>
        <motion.form className="sub" onSubmit={submit} noValidate initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }} transition={{ type: "spring", stiffness: 160, damping: 18, delay: 0.3 }}>
          <input type="email" name="email" placeholder="Enter your email" aria-label="Email address" required />
          <button className="btn by" type="submit">Subscribe</button>
        </motion.form>
        <motion.p className="msg" role="status" key={msg} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>{msg}</motion.p>
      </div>
      <div className="scene">
        <Image src={scene} alt="" fill sizes="100vw" />
        {/* wordmark rises out of the fairway */}
        <motion.div className="biglogo" initial={{ opacity: 0, y: 90, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1.3, ease }}>
          <Logo />
        </motion.div>
      </div>
      <FadeUp className="fcols" y={24}>
        <div><h4>Address</h4><p>{site.address[0]}<br />{site.address[1]}</p></div>
        <div style={{ textAlign: "right" }}><h4>CONTACT</h4><p>{site.email}<br />{site.phone}</p></div>
      </FadeUp>
      <div className="fbar">
        <div><span suppressHydrationWarning>© {site.name} {new Date().getFullYear()}</span>{footerLinks[0].map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>
        <div>{footerLinks[1].map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>
        <div>{footerLinks[2].map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>
      </div>
    </footer>
  );
}
