import { HiArrowUpRight } from "react-icons/hi2";
import SectionHeader from "../component/SectionHeader";
import { FadeUp } from "../component/motion";

const job = {
  period: "2025 — Now",
  role: "Frontend Developer → Full-Stack Developer",
  company: "Leotech Solutions & Consultancy",
  link: "https://leotechsolutions.org/",
  type: "Full-time · Lahore",
  summary:
    "Started as a frontend developer building responsive interfaces, then expanded into full-stack work across the frontend, backend and database.",
  points: [
    "Build responsive interfaces with React and Tailwind CSS, and develop and integrate REST APIs with Node.js and Express.",
    "Work with MySQL schemas, queries and data operations.",
    "Deliver features from UI implementation through API integration and data persistence.",
    "Contributed to HMS Care, POS Control Center & Inventory, the Sea Oil Trade DMCC ERP and a healthcare web and mobile app.",
    "Built Budget Planner, published on Google Play, with React Native (Expo), Expo Router, NativeWind and EAS Build.",
    "Collaborate with the team on reusable components and UI/UX consistency across products.",
  ],
  stack: ["React", "Next.js", "React Native", "Expo", "Node.js", "Express", "MySQL"],
};

const education = [
  { period: "In progress", title: "ADP Computer Science", place: "Riphah International University", note: "CGPA: 1st semester 3.47 · 2nd semester 3.30" },
  { period: "Completed", title: "Intermediate (ICS)", place: "KIPS College", note: "771 marks" },
  { period: "Completed", title: "Matriculation", place: "Modern Public High School", note: "801 marks" },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-sand text-ink font-body py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader index="03" label="Experience" title={"Where I’ve\n*worked and studied.*"} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <FadeUp>
                <p className="font-display font-semibold text-[clamp(1.9rem,3vw,2.6rem)] leading-none tracking-[-0.03em] whitespace-nowrap">
                  {job.period}
                </p>
                <a
                  href={job.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring draw-link group inline-flex items-center gap-1.5 mt-5 text-base font-semibold"
                >
                  {job.company}
                  <HiArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <p className="font-body text-[11px] uppercase tracking-[0.18em] text-stone mt-2">{job.type}</p>
              </FadeUp>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FadeUp>
              <h3 className="font-display font-semibold text-2xl md:text-3xl leading-[1.15] tracking-[-0.02em]">{job.role}</h3>
              <p className="text-[17px] leading-8 text-ink-soft mt-4 max-w-2xl">{job.summary}</p>
            </FadeUp>

            <ol className="mt-10 border-t border-ink/15">
              {job.points.map((p, i) => (
                <FadeUp as="li" key={p} delay={i * 0.05} y={16} className="grid grid-cols-12 gap-4 py-5 border-b border-ink/15">
                  <span className="col-span-2 md:col-span-1 font-body text-xs text-rust pt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="col-span-10 md:col-span-11 text-[15px] leading-7">{p}</p>
                </FadeUp>
              ))}
            </ol>
            <FadeUp>
              <p className="mt-6 font-body text-xs text-ink-soft">{job.stack.join(" / ")}</p>
            </FadeUp>
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          <FadeUp className="flex items-end justify-between gap-6 mb-6">
            <h3 className="font-display font-semibold text-2xl md:text-3xl tracking-[-0.02em]">Education</h3>
          </FadeUp>
          <ul className="border-t border-ink">
            {education.map((ed, i) => (
              <FadeUp
                as="li"
                key={ed.title}
                delay={i * 0.06}
                y={16}
                className="group grid grid-cols-12 gap-x-4 gap-y-1 py-6 border-b border-ink/15 items-baseline"
              >
                <span className="col-span-12 md:col-span-3 font-body text-[11px] uppercase tracking-[0.18em] text-stone">
                  {i === 0 && <span className="inline-block w-1.5 h-1.5 rounded-full bg-flame mr-2 align-middle" aria-hidden="true" />}
                  {ed.period}
                </span>
                <p className="col-span-12 md:col-span-5 font-display font-semibold text-xl tracking-[-0.015em] transition-colors group-hover:text-rust">
                  {ed.title}
                </p>
                <p className="col-span-12 md:col-span-4 text-sm text-ink-soft md:text-right">
                  {ed.place}
                  {ed.note && <span className="block font-body text-[11px] text-stone mt-1">{ed.note}</span>}
                </p>
              </FadeUp>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
