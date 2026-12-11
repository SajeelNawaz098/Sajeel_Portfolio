import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SectionHeader from "../component/SectionHeader";
import { ScrollText, FadeUp, Counter } from "../component/motion";
import aboutImg from "../assets/image.png";

// Facts only: each one can be checked against the projects and experience sections.
const facts = [
  { from: 2000, to: 2025, suffix: "", label: "Started building production software" },
  { to: 9, suffix: "+", label: "Projects across web and mobile" },
  { to: 1, suffix: "", label: "App published on Google Play" },
  { to: 3, suffix: "", label: "Platforms: web, mobile and API" },
];

const principles = [
  ["Contribute as a team", "I work across projects to improve features, fix issues and help the team ship reliably."],
  ["Follow established patterns", "I work inside existing codebases, APIs and interfaces and keep things consistent across platforms."],
  ["Focus on quality", "I track down bugs, improve how things work and keep production apps stable."],
];

function Portrait() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <figure ref={ref}>
      <div className="relative overflow-hidden rounded-[22px] aspect-square sm:aspect-[4/5] bg-sand">
        <motion.img
          src={aboutImg}
          alt="Portrait of Sajeel Nawaz"
          loading="lazy"
          decoding="async"
          style={{ y, scale: 1.18 }}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        {/* <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-paper/90 backdrop-blur px-3 py-1.5 font-body text-[10px] uppercase tracking-[0.18em] text-ink">
          <span className="w-1.5 h-1.5 rounded-full bg-green-600" aria-hidden="true" />
          Open to work
        </span> */}
      </div>
      <figcaption className="mt-3 sm:mt-4 flex justify-between font-body text-[11px] uppercase tracking-[0.16em] text-stone">
        <span>Sajeel Nawaz</span>
        <span>Full-Stack Developer</span>
      </figcaption>
    </figure>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-paper text-ink font-body border-t border-ink/10 py-16 sm:py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeader index="02" label="About" title={"A developer who likes\n*the whole picture.*"} />

        <ScrollText
          className="font-display font-medium text-[1.2rem] sm:text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.4] sm:leading-[1.35] tracking-[-0.015em] max-w-[900px]"
          text="I’m Sajeel, a full-stack developer from Lahore. I build the web apps, REST APIs and mobile apps that hospitals, shops and finance teams run on every day, from the first screen to the live server."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 md:gap-14 mt-10 sm:mt-16 md:mt-20">
          <FadeUp className="md:col-span-5 lg:col-span-4 md:sticky md:top-28 self-start">
            <Portrait />
          </FadeUp>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            <FadeUp>
              <p className="text-[15px] leading-7 sm:text-[17px] sm:leading-8 text-ink-soft max-w-xl">
                I care about clean code, fast screens and interfaces that are easy to use. I work in React, Node.js,
                MySQL and Expo, and I deliver features across the frontend, backend and database. I speak English and Urdu.
              </p>
            </FadeUp>

            <dl className="grid grid-cols-2 mt-8 sm:mt-12 border-t border-ink/15">
              {facts.map((f, i) => (
                <FadeUp
                  key={f.label}
                  delay={i * 0.08}
                  className={`py-5 sm:py-7 pr-3 sm:pr-4 border-b border-ink/15 ${i % 2 === 1 ? "pl-4 sm:pl-6 border-l" : ""}`}
                >
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-display font-semibold text-3xl sm:text-4xl md:text-[2.75rem] tracking-[-0.03em] text-ink">
                      <Counter from={f.from ?? 0} to={f.to} suffix={f.suffix} />
                    </span>
                    <span className="block text-[13px] leading-5 sm:text-sm text-ink-soft mt-1.5 sm:mt-2 max-w-[200px]">{f.label}</span>
                  </dd>
                </FadeUp>
              ))}
            </dl>

            <ol className="mt-10 sm:mt-14">
              {principles.map(([title, text], i) => (
                <FadeUp as="li" key={title} delay={i * 0.08} className="flex sm:grid sm:grid-cols-12 gap-3 sm:gap-4 py-5 border-t border-ink/15 last:border-b">
                  <span className="w-6 shrink-0 sm:w-auto sm:col-span-2 font-body text-xs text-rust pt-1">0{i + 1}</span>
                  <div className="sm:col-span-10">
                    <p className="font-display font-semibold text-lg tracking-[-0.01em]">{title}</p>
                    <p className="text-sm leading-7 text-ink-soft mt-1">{text}</p>
                  </div>
                </FadeUp>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
