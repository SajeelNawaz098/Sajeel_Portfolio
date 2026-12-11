import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeader from "../component/SectionHeader";
import { FadeUp } from "../component/motion";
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

function ProjectCard({ project, index, total, progress, stacked }) {
  const t = themes[project.id] || themes.hms;
  const [kind, discipline] = project.category.split("·").map((s) => s.trim());
  const links = Object.entries(project.links || {}).filter(([, href]) => href);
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
        className="relative w-full origin-top rounded-[28px] p-5 sm:p-8 lg:p-10 shadow-[0_-18px_50px_-30px_rgba(42,27,23,0.28)] ring-1 ring-ink/5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 font-body text-[11px] uppercase tracking-[0.2em] pb-5 border-b" style={{ borderColor: t.rule, color: t.sub }}>
          <span>
            <span style={{ color: t.fg }}>{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
          </span>
          <span>{kind}</span>
          <span className="hidden sm:inline">{discipline}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-7">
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

            {links.length > 0 && (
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
            )}
          </div>

          <div className="lg:col-span-7 lg:self-center">
            <div className="group relative aspect-[1586/992] w-full rounded-[18px] overflow-hidden" style={{ background: t.rule }}>
              <img
                src={project.image}
                alt={`${project.name} screenshot`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
              />
            </div>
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
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <ProjectCard key={p.id} project={p} index={i} total={projects.length} progress={scrollYProgress} stacked={stacked} />
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="bg-paper text-ink font-body pt-20 md:pt-28 pb-20 md:pb-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader index="01" label="Selected work" aside={`${projects.length} featured`} title={"Systems I’ve\n*built and shipped.*"} />
        <ProjectStack />

        <div className="mt-20 md:mt-24">
          <FadeUp className="flex items-end justify-between gap-6 mb-8">
            <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-[-0.02em]">More work</h3>
            <span className="font-body text-[11px] uppercase tracking-[0.2em] text-stone">{moreWork.length} projects</span>
          </FadeUp>
          <ul className="border-t border-ink/15">
            {moreWork.map((m, i) => (
              <FadeUp as="li" key={m.name} delay={i * 0.06} y={18} className="group relative border-b border-ink/15 overflow-hidden">
                <span
                  className="absolute inset-0 bg-peach translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
                  aria-hidden="true"
                />
                <div className="relative grid grid-cols-12 gap-x-4 gap-y-2 py-7 md:py-8 px-1 md:px-5 items-baseline transition-colors duration-300">
                  <span className="col-span-2 md:col-span-1 font-body text-xs text-stone group-hover:text-rust">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="col-span-10 md:col-span-4 font-display font-semibold text-xl md:text-2xl leading-tight tracking-[-0.015em] transition-transform duration-500 group-hover:translate-x-2">
                    {m.name}
                  </h4>
                  <p className="col-span-12 md:col-span-4 md:col-start-6 text-sm leading-6 text-ink-soft">{m.text}</p>
                  <p className="col-span-12 md:col-span-3 font-body text-[11px] leading-5 uppercase tracking-[0.12em] text-stone md:text-right group-hover:text-rust">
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
