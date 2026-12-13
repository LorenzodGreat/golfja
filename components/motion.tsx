"use client";
/**
 * Small motion vocabulary shared by every section, so timing and easing stay consistent.
 * Everything respects the visitor's "reduce motion" setting through <MotionProvider>.
 */
import { useRef, type CSSProperties, type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useTransform, type Variants } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;          // smooth "out-expo"-like curve
const view = { once: true, amount: 0.25 } as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ ease, duration: 0.8 }}>{children}</MotionConfig>;
}

type Box = { children?: ReactNode; className?: string; style?: CSSProperties; id?: string; delay?: number };

/** Fades and lifts into place when scrolled into view. */
export function FadeUp({ children, className, style, id, delay = 0, y = 40 }: Box & { y?: number }) {
  return (
    <motion.div id={id} className={className} style={style}
      initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={view}
      transition={{ duration: 0.9, ease, delay }}>
      {children}
    </motion.div>
  );
}

/** Parent that staggers its <Item> children as it enters the viewport. */
const parent: Variants = { hidden: {}, show: (gap: number = 0.1) => ({ transition: { staggerChildren: gap } }) };
export function Stagger({ children, className, style, id, gap = 0.1, as = "div" }: Box & { gap?: number; as?: "div" | "ul" | "nav" }) {
  const Tag = motion[as];
  return (
    <Tag id={id} className={className} style={style} variants={parent} custom={gap}
      initial="hidden" whileInView="show" viewport={view}>
      {children}
    </Tag>
  );
}

export const kinds: Record<string, Variants> = {
  up: { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } },
  pop: { hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } } },
  left: { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0, transition: { duration: 0.9, ease } } },
  wipe: { hidden: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 1.1, ease } } },
  circle: { hidden: { opacity: 0, scale: 0.7, rotate: -8 }, show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 120, damping: 16 } } },
};
export type ItemKind = keyof typeof kinds;

/** A child of <Stagger>. `kind` picks how it enters. */
export function Item({ children, className, style, kind = "up", as = "div" }: Box & { kind?: ItemKind; as?: "div" | "article" | "figure" | "span" }) {
  const Tag = motion[as];
  return <Tag className={className} style={style} variants={kinds[kind]}>{children}</Tag>;
}

/** Splits a heading into words that rise out of a mask one after another. */
const rise: Variants = { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.75, ease } } };
export function Words({ text, className, delay = 0, gap = 0.045, as = "h2", insertAt, insert }: {
  text: string; className?: string; delay?: number; gap?: number; as?: "h1" | "h2";
  /** Optional element (e.g. an inline image) placed after word number `insertAt`. */
  insertAt?: number; insert?: ReactNode;
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={view}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="wd"><motion.span variants={rise}>{w}</motion.span></span>{" "}
          {i + 1 === insertAt && <><motion.span className="ins" variants={kinds.pop}>{insert}</motion.span>{" "}</>}
        </span>
      ))}
    </Tag>
  );
}

/** Moves its content against the scroll by `distance` px for a sense of depth. */
export function Parallax({ children, className, style, distance = 80, x = false }: Box & { distance?: number; x?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const v = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return <motion.div ref={ref} className={className} style={{ ...style, ...(x ? { x: v } : { y: v }) }}>{children}</motion.div>;
}
