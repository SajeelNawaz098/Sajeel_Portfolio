import { HiArrowUp, HiArrowUpRight } from "react-icons/hi2";
import { FaGithub, FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { FadeUp, Magnetic } from "./motion";
import { scrollToId } from "./smoothScroll";
import darkLogo from "../assets/blacklogo.png";

const EMAIL = "sajeelnawaz201@gmail.com";

const nav = [
  ["projects", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["services", "Services"],
  ["contact", "Contact"],
];

const socials = [
  ["GitHub", "https://github.com/SajeelNawaz098", FaGithub],
  ["LinkedIn", "https://www.linkedin.com/in/sajeel-nawaz-8394313b3/", FaLinkedinIn],
  ["Instagram", "https://www.instagram.com/sajeelx_", FaInstagram],
  ["Facebook", "https://www.facebook.com/mian.sajeel.988", FaFacebookF],
];

const heading = "font-body text-[11px] uppercase tracking-[0.2em] text-stone mb-4";

export default function Footer({ time }) {
  return (
    <footer className="bg-sand text-ink font-body">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-16 md:pt-20 pb-8">
        {/* Phone footer */}
        <FadeUp className="sm:hidden">
          <div className="flex items-center gap-3">
            <img src={darkLogo} alt="" className="w-9 h-9 object-contain" />
            <div>
              <p className="font-display font-semibold text-lg leading-tight">Sajeel Nawaz</p>
              <p className="text-sm text-ink-soft">Full-stack developer</p>
            </div>
          </div>
          <p className="text-[14px] leading-6 text-ink-soft mt-4">
            I build web apps, REST APIs and mobile apps with React, Node.js, MySQL and React Native.
          </p>
          <span className="inline-flex items-center gap-2 mt-4 rounded-full bg-paper border border-ink/10 px-3 py-1.5 text-xs font-medium">
            <span className="relative flex w-2 h-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-60" />
              <span className="relative w-2 h-2 rounded-full bg-green-600" />
            </span>
            Available for new projects
          </span>

          <div className="flex items-center gap-2.5 mt-7">
            <a
              href={`mailto:${EMAIL}`}
              className="focus-ring flex-1 inline-flex items-center justify-between rounded-full bg-ink text-paper pl-5 pr-1.5 py-1.5 text-[14px] font-semibold"
            >
              Email me
              <span className="grid place-items-center w-9 h-9 rounded-full bg-flame text-ink" aria-hidden="true">
                <HiArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
          <ul className="flex items-center gap-2.5 mt-4" aria-label="Social links">
            {socials.map(([label, href, Icon]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="focus-ring grid place-items-center w-11 h-11 rounded-full bg-paper border border-ink/10 text-ink-soft"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <nav aria-label="Footer" className="mt-8">
            <p className={heading}>Menu</p>
            <ul className="grid grid-cols-3 gap-y-3 text-[14px]">
              {nav.map(([id, label]) => (
                <li key={id}>
                  <button type="button" onClick={() => scrollToId(id)} className="focus-ring">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </FadeUp>

        <div className="sm:hidden flex items-center justify-between gap-3 mt-8 pt-5 border-t border-ink/10 text-xs text-stone">
          <span>Lahore, Pakistan</span>
          <span>{time} PKT</span>
        </div>
        <p className="sm:hidden text-xs text-stone mt-2">© {new Date().getFullYear()} Sajeel Nawaz. Designed and built in Lahore.</p>

        {/* Tablet and desktop footer */}
        <FadeUp className="hidden sm:grid grid-cols-2 md:grid-cols-12 gap-x-6 sm:gap-x-8 gap-y-10 sm:gap-y-12 pb-10 sm:pb-14 border-b border-ink/10">
          <div className="col-span-2 md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={darkLogo} alt="" className="w-9 h-9 object-contain" />
              <div>
                <p className="font-display font-semibold text-lg leading-tight">Sajeel Nawaz</p>
                <p className="text-sm text-ink-soft">Full-stack developer</p>
              </div>
            </div>
            <p className="text-[15px] leading-7 text-ink-soft mt-6 max-w-sm">
              I build web apps, REST APIs and mobile apps with React, Node.js, MySQL and React Native.
            </p>
            <span className="inline-flex items-center gap-2 mt-6 rounded-full bg-paper border border-ink/10 px-3.5 py-1.5 text-xs font-medium">
              <span className="relative flex w-2 h-2" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-60" />
                <span className="relative w-2 h-2 rounded-full bg-green-600" />
              </span>
              Available for new projects
            </span>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <p className={heading}>Menu</p>
            <ul className="space-y-2.5 text-[15px]">
              {nav.map(([id, label]) => (
                <li key={id}>
                  <button type="button" onClick={() => scrollToId(id)} className="focus-ring draw-link hover:text-rust transition-colors">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className={heading}>Socials</p>
            <ul className="space-y-2.5 text-[15px]">
              {socials.map(([label, href, Icon]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring group inline-flex items-center gap-2 hover:text-rust transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5 text-stone group-hover:text-rust transition-colors" aria-hidden="true" />
                    <span className="draw-link">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <p className={heading}>Contact</p>
            <a href={`mailto:${EMAIL}`} className="focus-ring group inline-flex items-center gap-1 text-[15px] font-semibold hover:text-rust transition-colors">
              Email me
              <HiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <p className="text-[15px] text-ink-soft mt-2.5">Lahore, Pakistan</p>
            <p className="font-body text-xs text-ink-soft mt-2.5">{time} PKT</p>
          </div>
        </FadeUp>

        <div className="hidden sm:flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-5 pt-7">
          <p className="text-xs text-stone">© {new Date().getFullYear()} Sajeel Nawaz. Designed and built in Lahore.</p>
          {/* <Magnetic strength={0.35}>
            <button
              type="button"
              onClick={() => scrollToId("home")}
              className="focus-ring group inline-flex items-center gap-2 rounded-full bg-paper border border-ink/10 pl-4 pr-1.5 py-1.5 text-xs font-semibold hover:border-flame transition-colors"
            >
              Back to top
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-flame text-ink transition-transform group-hover:-translate-y-0.5">
                <HiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          </Magnetic> */}
        </div>
      </div>
    </footer>
  );
}
