// Animation building blocks for the sections below the hero (Motion for React).
import { useEffect, useRef, useState } from "react";
import {
  motion, animate, useInView, useReducedMotion, useScroll, useSpring, useTransform,
  useMotionValue, useVelocity, useAnimationFrame,
} from "motion/react";

import { EASE } from "./ease";

/**
 * Heading whose words slide up from behind a mask when it scrolls into view.
 * Wrap words in *asterisks* to colour them; use \n for a line break.
 */
export function RevealText({ text, as: Tag = "h2", className = "", delay = 0, accentClass = "text-flame" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  // Pre-compute words with their accent state and running index.
  const lines = [];
  let inAccent = false;
  let index = 0;
  for (const line of text.split("\n")) {
    const words = [];
    for (const raw of line.split(" ").filter(Boolean)) {
      const starts = raw.startsWith("*");
      const accent = inAccent || starts;
      if (starts) inAccent = true;
      if (raw.endsWith("*")) inAccent = false;
      words.push({ word: raw.replace(/\*/g, ""), accent, i: index++ });
    }
    lines.push(words);
  }

  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/[*]/g, "").replace(/\n/g, " ")}>
      {lines.map((words, li) => (
        <span key={li} className="block" aria-hidden="true">
          {words.map(({ word, accent, i }) => (
            <span key={i} className="inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em] mr-[0.22em] last:mr-0">
              <motion.span
                className={`inline-block ${accent ? accentClass : ""}`}
                initial={reduce ? false : { y: "110%" }}
                animate={inView || reduce ? { y: "0%" } : undefined}
                transition={{ duration: 0.95, ease: EASE, delay: delay + i * 0.045 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.24em]">
      {children}
    </motion.span>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
export function ScrollText({ text, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <ScrollWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </ScrollWord>
        ))}
      </span>
    </p>
  );
}

/** Fades and lifts its content in once, when scrolled into view. */
export function FadeUp({ children, delay = 0, y = 28, className = "", as = "div", ...rest }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Pulls its child toward the cursor while hovered (desktop only by nature of mouse events). */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x, y }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

/** Counts up to `to` the first time it is seen. */
export function Counter({ from = 0, to, suffix = "", duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(from, to, {
      duration: reduce ? 0 : duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, from, to, duration, reduce]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** Endless marquee that speeds up and flips direction with scroll velocity. */
export function Marquee({ children, baseVelocity = 2, className = "" }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    moveBy += direction.current * moveBy * f;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`overflow-hidden whitespace-nowrap flex ${className}`}>
      <motion.div className="flex whitespace-nowrap flex-nowrap" style={{ x }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0" aria-hidden={k > 0 ? "true" : undefined}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Pill call-to-action. On hover the label rolls up letter by letter, a fill grows
 * out of the arrow badge to flip the colours, and the arrow is swapped for a new one.
 */
export function RollButton({ href, label, icon: Icon, className = "", base = "bg-ink text-paper", hoverText = "text-ink", fill = "bg-paper", arrowHover = "text-flame", ...rest }) {
  const Tag = href ? motion.a : motion.button;
  const spring = { duration: 0.5, ease: EASE };
  return (
    <Tag
      href={href}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap={{ scale: 0.97 }}
      className={`focus-ring relative inline-flex items-center gap-5 h-[60px] pl-7 pr-2 rounded-full ${base} overflow-hidden isolate disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      {...rest}
    >
      {/* Fill that grows out of the badge */}
      <motion.span
        aria-hidden="true"
        className={`absolute right-2 top-2 w-11 h-11 rounded-full -z-10 ${fill}`}
        variants={{ rest: { scale: 1 }, hover: { scale: 14 } }}
        transition={{ duration: 0.6, ease: EASE }}
      />

      <span className="relative text-[15px] font-semibold tracking-[-0.01em]" aria-label={label}>
        {[...label].map((ch, i) => (
          <span key={i} className="relative inline-block overflow-hidden align-bottom" aria-hidden="true">
            <motion.span
              className="inline-block"
              variants={{ rest: { y: "0%" }, hover: { y: "-100%" } }}
              transition={{ ...spring, delay: i * 0.018 }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
            <motion.span
              className={`absolute left-0 top-full inline-block ${hoverText}`}
              variants={{ rest: { y: "0%" }, hover: { y: "-100%" } }}
              transition={{ ...spring, delay: i * 0.018 }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          </span>
        ))}
      </span>

      <span className="relative grid place-items-center w-11 h-11 rounded-full overflow-hidden text-ink" aria-hidden="true">
        <motion.span
          className="absolute"
          variants={{ rest: { x: 0, y: 0 }, hover: { x: 32, y: -32 } }}
          transition={spring}
        >
          <Icon className="w-5 h-5" />
        </motion.span>
        <motion.span
          className={`absolute ${arrowHover}`}
          variants={{ rest: { x: -32, y: 32 }, hover: { x: 0, y: 0 } }}
          transition={{ ...spring, delay: 0.08 }}
        >
          <Icon className="w-5 h-5" />
        </motion.span>
      </span>
    </Tag>
  );
}
