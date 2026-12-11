import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { HiArrowUpRight, HiPlus } from "react-icons/hi2";
import SectionHeader from "../component/SectionHeader";
import { FadeUp } from "../component/motion";
import { EASE } from "../component/ease";
import useMediaQuery from "../component/useMediaQuery";
import { projects, moreWork } from "../data/projects";

// Each featured project gets its own colourway so the stacked cards read as distinct objects.
const themes = {
  hms: { bg: "#FDE7DC", fg: "#2A1B17", sub: "rgba(42,27,23,0.72)", accent: "#C2321F", rule: "rgba(42,27,23,0.12)" },
  "pos-inventory": { bg: "#FF5A47", fg: "#2A1B17", sub: "rgba(42,27,23,0.8)", accent: "#2A1B17", rule: "rgba(42,27,23,0.18)" },
  "shift-planner": { bg: "#F1E6D8", fg: "#2A1B17", sub: "rgba(42,27,23,0.72)", accent: "#C2321F", rule: "rgba(42,27,23,0.12)" },
  "budget-planner": { bg: "#F8D3C4", fg: "#2A1B17", sub: "rgba(42,27,23,0.74)", accent: "#A82A1A", rule: "rgba(42,27,23,0.14)" },
};

const linkLabels = { live: "Live demo", source: "Source code", caseStudy: "Case study", store: "Google Play" };

/** "View details" / "Hide details" toggle. */
function DetailsToggle({ open, onClick, controls, t, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      className={`focus-ring group inline-flex items-center gap-2.5 rounded-full border pl-4 pr-1.5 py-1.5 text-sm font-semibold transition-colors ${className}`}
      style={{ borderColor: t.fg, color: t.fg }}
    >
      {open ? "Hide details" : "View details"}
      <span
        className="grid place-items-center w-7 h-7 rounded-full transition-transform duration-300"
        style={{ background: t.fg, color: t.bg, transform: open ? "rotate(45deg)" : "none" }}
        aria-hidden="true"
      >
        <HiPlus className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}

function ProjectLinks({ project, t }) {
  const links = Object.entries(project.links || {}).filter(([, href]) => href);
  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-3 mt-6">
      {links.map(([key, href]) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:opacity-80"
          style={{ borderColor: t.fg }}
        >
          {linkLabels[key] || key}
          <HiArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

/** Role, features, stack and links: the part that stays hidden until "View details". */
function Details({ project, t, compact = false }) {
  return (
    <div className={compact ? "text-[14px]" : "text-[15px]"}>
      <p className="font-body text-[10px] uppercase tracking-[0.22em] mb-2" style={{ color: t.accent }}>My role</p>
      <p className="leading-7">{project.contribution}</p>

      <ul className="mt-5 space-y-2 text-sm leading-6" style={{ color: t.sub }}>
        {project.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <span style={{ color: t.accent }} aria-hidden="true">↳</span>
            {f}
          </li>
        ))}
      </ul>

      <p className="mt-5 pt-4 border-t font-body text-xs leading-6" style={{ color: t.sub, borderColor: t.rule }}>
        {project.stack.join(" / ")}
      </p>

      <ProjectLinks project={project} t={t} />
    </div>
  );
}

/** Details that slide open below the card (phones and tablets). */
function Expand({ open, id, children }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          key="details"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Screenshot({ project, t, rounded = "rounded-[18px]" }) {
  return (
    <div className={`group relative aspect-[1586/992] w-full overflow-hidden ${rounded}`} style={{ background: t.rule }}>
      <img
        src={project.image}
        alt={`${project.name} screenshot`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
}

/* ---------- Phone card ---------- */
function ProjectCardMobile({ project, index, total }) {
  const t = themes[project.id] || themes.hms;
  const [kind] = project.category.split("·").map((s) => s.trim());
  const [open, setOpen] = useState(false);
  const id = `details-m-${project.id}`;

  return (
    <FadeUp as="article" y={20} className="rounded-[22px] p-3 pb-5 ring-1 ring-ink/5 shadow-[0_14px_30px_-22px_rgba(42,27,23,0.35)]" style={{ background: t.bg, color: t.fg }}>
      <Screenshot project={project} t={t} rounded="rounded-[14px]" />
      <div className="px-2 pt-4">
        <p className="flex items-center gap-2 font-body text-[10px] uppercase tracking-[0.18em]" style={{ color: t.sub }}>
          <span style={{ color: t.fg }}>{String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{kind}</span>
        </p>
        <h3 className="mt-2 font-display font-semibold text-[1.55rem] leading-[1.1] tracking-[-0.02em]">{project.name}</h3>
        <p className="mt-2.5 text-[14px] leading-6" style={{ color: t.sub }}>{project.problem}</p>

        <DetailsToggle open={open} onClick={() => setOpen((v) => !v)} controls={id} t={t} className="mt-4" />
        <Expand open={open} id={id}>
          <div className="pt-5 mt-5 border-t" style={{ borderColor: t.rule }}>
            <Details project={project} t={t} compact />
          </div>
        </Expand>
      </div>
    </FadeUp>
  );
}

/* ---------- Tablet / desktop card ---------- */
function ProjectCard({ project, index, total, progress, stacked, flip }) {
  const t = themes[project.id] || themes.hms;
  const [kind, discipline] = project.category.split("·").map((s) => s.trim());
  const [open, setOpen] = useState(false);
  const id = `details-${project.id}`;
  // Earlier cards shrink slightly as later ones slide over them.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.045]);

  return (
    <div className={stacked ? "sticky top-0 h-screen flex items-center" : "py-2.5"}>
      <motion.article
        style={{
          scale: stacked ? scale : 1,
          top: stacked ? `calc(-4vh + ${index * 26}px)` : undefined,
          background: t.bg,
          color: t.fg,
        }}
        className="relative w-full origin-top rounded-[28px] p-8 lg:p-10 shadow-[0_-18px_50px_-30px_rgba(42,27,23,0.28)] ring-1 ring-ink/5"
      >
        <div className="flex items-center justify-between gap-3 font-body text-[11px] uppercase tracking-[0.2em] pb-5 border-b" style={{ borderColor: t.rule, color: t.sub }}>
          <span>
            <span style={{ color: t.fg }}>{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
          </span>
          <span>{kind}</span>
          <span>{discipline}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-7">
          {flip ? (
            /* Desktop: original layout, everything visible */
            <div className="lg:col-span-5 flex flex-col">
              <h3 className="font-display font-semibold text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.05] tracking-[-0.025em]">
                {project.name}
              </h3>
              <p className="mt-5 text-[15px] leading-7" style={{ color: t.sub }}>{project.problem}</p>

              <div className="mt-6 pt-5 border-t" style={{ borderColor: t.rule }}>
                <p className="font-body text-[10px] uppercase tracking-[0.22em] mb-2" style={{ color: t.accent }}>My role</p>
                <p className="text-[15px] leading-7">{project.contribution}</p>
              </div>

              <ul className="mt-5 space-y-1.5 text-sm leading-6" style={{ color: t.sub }}>
                {project.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span style={{ color: t.accent }} aria-hidden="true">↳</span>
                    {f}
                  </li>
                ))}
              </ul>

              <p className="mt-6 font-body text-xs leading-6" style={{ color: t.sub }}>
                {project.stack.join(" / ")}
              </p>

              <ProjectLinks project={project} t={t} />
            </div>
          ) : (
            /* Tablet: summary first, details behind "View details" */
            <div className="flex flex-col">
              <h3 className="font-display font-semibold text-[clamp(1.9rem,2.6vw,2.4rem)] leading-[1.05] tracking-[-0.025em]">
                {project.name}
              </h3>
              <p className="mt-5 text-[15px] leading-7" style={{ color: t.sub }}>{project.problem}</p>
              <div className="mt-6">
                <DetailsToggle open={open} onClick={() => setOpen((v) => !v)} controls={id} t={t} />
              </div>
              <Expand open={open} id={id}>
                <div className="pt-6 mt-6 border-t" style={{ borderColor: t.rule }}>
                  <Details project={project} t={t} />
                </div>
              </Expand>
            </div>
          )}

          <div className="order-first lg:order-none lg:col-span-7 lg:self-center">
            <Screenshot project={project} t={t} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function ProjectStack() {
  const ref = useRef(null);
  // Stack only where a whole card fits on screen; otherwise cards simply flow.
  const stacked = useMediaQuery("(min-width: 1024px) and (min-height: 760px)");
  const isLg = useMediaQuery("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} total={projects.length} progress={scrollYProgress} stacked={stacked} flip={isLg} />
      ))}
    </div>
  );
}

export default function Projects() {
  const isPhone = useMediaQuery("(max-width: 639px)");

  return (
    <section id="projects" className="bg-paper text-ink font-body pt-16 sm:pt-20 md:pt-28 pb-16 sm:pb-20 md:pb-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeader index="01" label="Selected work" aside={`${projects.length} featured`} title={"Systems I’ve\n*built and shipped.*"} />

        {isPhone ? (
          <div className="space-y-4">
            {projects.map((p, i) => (
              <ProjectCardMobile key={p.id} project={p} index={i} total={projects.length} />
            ))}
          </div>
        ) : (
          <ProjectStack />
        )}

        <div className="mt-16 md:mt-24">
          <FadeUp className="flex items-end justify-between gap-6 mb-6 md:mb-8">
            <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-[-0.02em]">More work</h3>
            <span className="font-body text-[11px] uppercase tracking-[0.2em] text-stone">{moreWork.length} projects</span>
          </FadeUp>

          {/* Phone: compact stacked list */}
          <ul className="sm:hidden space-y-3">
            {moreWork.map((m, i) => (
              <FadeUp as="li" key={m.name} delay={i * 0.04} y={14} className="rounded-2xl bg-sand/70 ring-1 ring-ink/5 p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display font-semibold text-lg leading-snug tracking-[-0.01em]">{m.name}</h4>
                  <span className="font-body text-[11px] text-stone shrink-0">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-1.5 text-[14px] leading-6 text-ink-soft">{m.text}</p>
                <p className="mt-2.5 font-body text-[10px] leading-4 uppercase tracking-[0.12em] text-rust">{m.kind}</p>
              </FadeUp>
            ))}
          </ul>

          {/* Tablet and up: table-style rows */}
          <ul className="hidden sm:block border-t border-ink/15">
            {moreWork.map((m, i) => (
              <FadeUp as="li" key={m.name} delay={i * 0.06} y={18} className="group relative border-b border-ink/15 overflow-hidden">
                <span
                  className="absolute inset-0 bg-peach translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                  aria-hidden="true"
                />
                <div className="relative grid grid-cols-12 gap-x-4 gap-y-2 py-7 md:py-8 px-1 md:px-5 items-baseline transition-colors duration-300">
                  <span className="col-span-1 font-body text-xs text-stone group-hover:text-rust">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="col-span-11 md:col-span-4 font-display font-semibold text-xl md:text-2xl leading-tight tracking-[-0.015em] transition-transform duration-500 group-hover:translate-x-2">
                    {m.name}
                  </h4>
                  <p className="col-span-11 col-start-2 md:col-span-4 md:col-start-6 text-sm leading-6 text-ink-soft">{m.text}</p>
                  <p className="col-span-11 col-start-2 md:col-span-3 md:col-start-auto font-body text-[11px] leading-5 uppercase tracking-[0.12em] text-stone md:text-right group-hover:text-rust">
                    {m.kind}
                  </p>
                </div>
              </FadeUp>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
