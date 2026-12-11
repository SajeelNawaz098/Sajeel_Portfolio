import {
  SiReact, SiNextdotjs, SiNestjs, SiTailwindcss, SiRedux, SiHtml5, SiJavascript, SiTypescript,
  SiExpo, SiNodedotjs, SiExpress, SiJsonwebtokens, SiMysql,
  SiGit, SiGithub, SiPostman, SiFigma, SiVercel, SiPrisma,
} from "react-icons/si";
import { FaMobileAlt, FaDatabase, FaCode, FaServer, FaEnvelope, FaLayerGroup, FaFileExcel, FaFilePdf } from "react-icons/fa";
import SectionHeader from "../component/SectionHeader";
import { FadeUp, Marquee } from "../component/motion";

const groups = [
  {
    title: "Frontend",
    items: [
      ["React", SiReact], ["Next.js", SiNextdotjs], ["JavaScript", SiJavascript], ["TypeScript", SiTypescript],
      ["Redux", SiRedux], ["Tailwind CSS", SiTailwindcss], ["HTML & CSS", SiHtml5],
    ],
  },
  {
    title: "Backend",
    items: [["Node.js", SiNodedotjs], ["Express", SiExpress], ["NestJS", SiNestjs], ["REST APIs", FaServer], ["JWT auth", SiJsonwebtokens]],
  },
  {
    title: "Mobile",
    items: [["React Native", FaMobileAlt], ["Expo", SiExpo], ["Expo Router", SiExpo], ["NativeWind", SiTailwindcss], ["Reanimated", FaLayerGroup]],
  },
  {
    title: "Databases",
    items: [["MySQL", SiMysql], ["Prisma", SiPrisma], ["Schema design", FaDatabase], ["Transactional queries", FaDatabase]],
  },
  {
    title: "Tools",
    items: [
      ["Git", SiGit], ["GitHub", SiGithub], ["Postman", SiPostman], ["Figma", SiFigma],
      ["EmailJS", FaEnvelope], ["SheetJS", FaFileExcel], ["React PDF", FaFilePdf], ["Vercel", SiVercel], ["EAS Build", FaCode],
    ],
  },
];

const rowOne = ["React", "Next.js", "Node.js", "Express", "MySQL", "TypeScript"];
const rowTwo = ["React Native", "Expo", "Tailwind CSS", "NestJS", "REST APIs", "Redux"];

function MarqueeRow({ words, muted }) {
  return words.map((w) => (
    <span key={w} className="flex items-center">
      <span
        className={`font-display font-semibold text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.2] tracking-[-0.025em] px-[0.6em] ${
          muted ? "text-ink/30" : "text-ink"
        }`}
      >
        {w}
      </span>
      <span className="text-flame text-[clamp(0.8rem,1.2vw,1.05rem)]" aria-hidden="true">✺</span>
    </span>
  ));
}

export default function Skills() {
  return (
    <section id="skills" className="bg-paper text-ink font-body py-16 sm:py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeader index="04" label="Skills" title={"What I\n*work with.*"} />
      </div>

      <div
        className="py-4 sm:py-6 md:py-8 border-y border-ink/10 space-y-1 sm:space-y-2 md:space-y-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        aria-hidden="true"
      >
        <Marquee baseVelocity={-1.2}>
          <MarqueeRow words={rowOne} />
        </Marquee>
        <Marquee baseVelocity={1.2}>
          <MarqueeRow words={rowTwo} muted />
        </Marquee>
      </div>

      {/* Phone: each group as a wrap of compact tags */}
      <div className="sm:hidden px-4 mt-10 space-y-7">
        {groups.map((g, gi) => (
          <FadeUp key={g.title} delay={gi * 0.05} y={16}>
            <h3 className="flex items-baseline justify-between border-b border-ink pb-2.5 font-body text-[11px] uppercase tracking-[0.2em]">
              {g.title}
              <span className="text-stone">({String(g.items.length).padStart(2, "0")})</span>
            </h3>
            <ul className="flex flex-wrap gap-2 mt-3.5">
              {g.items.map(([name, Icon]) => (
                <li key={name} className="inline-flex items-center gap-2 rounded-full bg-sand/80 ring-1 ring-ink/5 px-3 py-1.5 text-[13px]">
                  <Icon className="w-3.5 h-3.5 text-stone" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </FadeUp>
        ))}
      </div>

      {/* Tablet and up: grouped lists */}
      <div className="hidden sm:block max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-14">
          {groups.map((g, gi) => (
            <FadeUp key={g.title} delay={gi * 0.07} className={gi === groups.length - 1 ? "col-span-2 md:col-span-1" : ""}>
              <h3 className="flex items-baseline justify-between border-b border-ink pb-3 font-body text-[11px] uppercase tracking-[0.2em]">
                {g.title}
                <span className="text-stone">({String(g.items.length).padStart(2, "0")})</span>
              </h3>
              <ul className={gi === groups.length - 1 ? "grid grid-cols-2 md:grid-cols-1 gap-x-8" : ""}>
                {g.items.map(([name, Icon]) => (
                  <li
                    key={name}
                    className="group flex items-center gap-3 py-3 border-b border-ink/10 text-[15px] transition-colors hover:text-rust"
                  >
                    <Icon className="w-4 h-4 text-stone transition-colors group-hover:text-rust" aria-hidden="true" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">{name}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
