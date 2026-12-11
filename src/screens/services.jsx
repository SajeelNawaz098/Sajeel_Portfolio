import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SectionHeader from "../component/SectionHeader";
import { FadeUp } from "../component/motion";
import { EASE } from "../component/ease";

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
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="bg-peach text-ink font-body py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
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
                  className="focus-ring group w-full grid grid-cols-12 items-center gap-4 py-6 md:py-7 text-left"
                >
                  <span className="col-span-2 md:col-span-1 font-body text-xs text-stone">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`col-span-8 md:col-span-9 font-display font-semibold text-[clamp(1.5rem,2.8vw,2.3rem)] leading-tight tracking-[-0.02em] transition-colors duration-300 ${
                      isOpen ? "text-rust" : "group-hover:text-rust"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="col-span-2 flex justify-end">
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
                      <div className="grid grid-cols-12 gap-4 pb-10">
                        <p className="col-span-12 md:col-span-5 md:col-start-2 text-[17px] leading-8 text-ink-soft">{s.text}</p>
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

        <div className="mt-20 md:mt-24">
          <FadeUp className="flex items-end justify-between gap-6 mb-10">
            <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-[-0.02em]">How I work</h3>
            <span className="font-body text-[11px] uppercase tracking-[0.2em] text-stone">From first call to launch</span>
          </FadeUp>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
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
                <p className="font-display font-semibold text-4xl tracking-[-0.03em] text-outline mt-5">0{i + 1}</p>
                <p className="font-display font-semibold text-xl tracking-[-0.015em] mt-3">{title}</p>
                <p className="text-[15px] leading-7 text-ink-soft mt-2">{text}</p>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
