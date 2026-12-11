import { motion } from "motion/react";
import { RevealText } from "./motion";
import { EASE } from "./ease";

/**
 * Editorial section opener: a label row with a drawn rule, then a large display heading.
 * `title` supports *accent* words and \n line breaks (see RevealText).
 */
export default function SectionHeader({ index, label, title, aside, tone = "light", className = "" }) {
  const dark = tone === "dark";
  return (
    <div className={`mb-8 sm:mb-10 md:mb-14 ${className}`}>
      <div className={`flex items-center gap-4 font-body text-[11px] uppercase tracking-[0.22em] ${dark ? "text-paper/60" : "text-stone"}`}>
        <span>({index})</span>
        <span className={dark ? "text-paper" : "text-ink"}>{label}</span>
        <motion.span
          className={`h-px flex-1 origin-left ${dark ? "bg-paper/20" : "bg-ink/15"}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
          aria-hidden="true"
        />
        {aside && <span className="hidden sm:inline">{aside}</span>}
      </div>
      <RevealText
        text={title}
        className={`mt-4 sm:mt-5 font-display font-semibold text-[1.85rem] sm:text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.03em] ${dark ? "text-paper" : "text-ink"}`}
      />
    </div>
  );
}
