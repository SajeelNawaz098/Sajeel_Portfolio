import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHeader from "../component/SectionHeader";
import { FadeUp } from "../component/motion";
import { EASE } from "../component/ease";
import useMediaQuery from "../component/useMediaQuery";

const services = [
  {
    title: "Web applications",
    text: "Dashboards, admin panels and business systems in React, built around how your team actually works.",
    deliver: ["Role-based dashboards", "Reports with PDF and Excel export", "Responsive company websites"],
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "APIs & backend",
    text: "REST APIs with authentication and role-based access on Node.js, Express and MySQL, ready to serve both web and mobile.",
    deliver: ["REST API design", "Auth with JWT and roles", "MySQL schema and queries"],
    tags: ["Node.js", "Express", "MySQL"],
  },
  {
    title: "Mobile apps",
    text: "Cross-platform iOS and Android apps with React Native and Expo, from first screen to store release.",
    deliver: ["React Native + Expo apps", "Gestures and animations", "Play Store release with EAS"],
    tags: ["React Native", "Expo", "EAS Build"],
  },
];

const process = [
  ["Understand", "Talk through the goal, the users and what “done” looks like."],
  ["Plan", "Agree on screens, data model and API before writing code."],
  ["Build", "Ship in small pieces you can review, with regular updates."],
  ["Launch", "Deploy, fix what real use turns up and keep it running."],
];

export default function Services() {
  // Desktop opens the first service; phones and tablets start with everything closed.
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [open, setOpen] = useState(isDesktop ? 0 : -1);

  return (
    <section id="services" className="bg-peach text-ink font-body py-16 sm:py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeader index="05" label="Services" title={"How I can\n*help you.*"} />

        <ul className="border-t border-ink">
          {services.map((s, i) => {
            const isOpen = open === i;
            const panelId = `service-${i}`;
            return (
              <FadeUp as="li" key={s.title} delay={i * 0.06} y={18} className="border-b border-ink/20">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="focus-ring group w-full grid grid-cols-[auto_1fr_auto] sm:grid-cols-12 items-center gap-3 sm:gap-4 py-5 sm:py-6 md:py-7 text-left"
                >
                  <span className="sm:col-span-2 md:col-span-1 font-body text-xs text-stone w-6 sm:w-auto">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`sm:col-span-8 md:col-span-9 font-display font-semibold text-[1.35rem] sm:text-[clamp(1.5rem,2.8vw,2.3rem)] leading-tight tracking-[-0.02em] transition-colors duration-300 ${
                      isOpen ? "text-rust" : "group-hover:text-rust"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="sm:col-span-2 flex justify-end">
                    <span
                      className={`relative flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border transition-colors duration-300 ${
                        isOpen ? "bg-ink border-ink text-paper" : "border-ink/30 group-hover:border-ink"
                      }`}
                      aria-hidden="true"
                    >
                      <span className="absolute w-4 h-[1.5px] bg-current" />
                      <motion.span className="absolute w-4 h-[1.5px] bg-current" animate={{ rotate: isOpen ? 0 : 90 }} transition={{ duration: 0.4, ease: EASE }} />
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-12 gap-4 pb-8 sm:pb-10 pl-9 sm:pl-0">
                        <p className="col-span-12 md:col-span-5 md:col-start-2 text-[15px] leading-7 sm:text-[17px] sm:leading-8 text-ink-soft">{s.text}</p>
                        <ul className="col-span-12 md:col-span-4 md:col-start-8 space-y-2.5">
                          {s.deliver.map((d) => (
                            <li key={d} className="flex gap-3 text-[15px]">
                              <span className="text-rust" aria-hidden="true">↳</span>
                              {d}
                            </li>
                          ))}
                          <li className="pt-3 font-body text-xs text-stone">{s.tags.join(" / ")}</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </FadeUp>
            );
          })}
        </ul>

        <div className="mt-16 md:mt-24">
          <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-6 mb-8 sm:mb-10">
            <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-[-0.02em]">How I work</h3>
            <span className="font-body text-[11px] uppercase tracking-[0.2em] text-stone">From first call to launch</span>
          </FadeUp>
          {/* Phone: vertical timeline */}
          <ol className="sm:hidden relative">
            {process.map(([title, text], i) => (
              <FadeUp as="li" key={title} delay={i * 0.08} y={16} className="relative flex gap-4 pb-7 last:pb-0">
                {i < process.length - 1 && (
                  <span className="absolute left-[19px] top-10 bottom-0 w-px bg-ink/20" aria-hidden="true" />
                )}
                <span className="relative z-10 grid place-items-center w-10 h-10 shrink-0 rounded-full bg-ink text-paper font-display font-semibold text-sm">
                  0{i + 1}
                </span>
                <div className="pt-1.5">
                  <p className="font-display font-semibold text-lg leading-tight tracking-[-0.015em]">{title}</p>
                  <p className="text-[14px] leading-6 text-ink-soft mt-1.5">{text}</p>
                </div>
              </FadeUp>
            ))}
          </ol>

          {/* Tablet and desktop: columns */}
          <ol className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {process.map(([title, text], i) => (
              <FadeUp as="li" key={title} delay={i * 0.1}>
                <motion.span
                  className="block h-[2px] bg-ink origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.15 }}
                  aria-hidden="true"
                />
                <p className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-outline mt-4 sm:mt-5">0{i + 1}</p>
                <p className="font-display font-semibold text-lg sm:text-xl tracking-[-0.015em] mt-2 sm:mt-3">{title}</p>
                <p className="text-[14px] leading-6 sm:text-[15px] sm:leading-7 text-ink-soft mt-1.5 sm:mt-2">{text}</p>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
