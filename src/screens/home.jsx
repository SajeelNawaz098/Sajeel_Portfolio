import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { HiArrowRight, HiMiniPlay, HiMiniPause } from "react-icons/hi2";
import bgImage from "../assets/bg2.png";
import profileImage from "../assets/cardimg.png";
import logoImg from "../assets/logo.png";
import blackLogoImg from "../assets/blacklogo.png";
import music from "../assets/beanie-piano.mp3";
import { scrollToId } from "../component/smoothScroll";

const LogoIcon = ({ size = 32 }) => (
  <img src={logoImg} alt="" width={size} height={size} style={{ objectFit: "contain" }} />
);

const BlackLogoIcon = ({ size = 32 }) => (
  <img src={blackLogoImg} alt="" width={size} height={size} style={{ objectFit: "contain" }} />
);

const BAR_HEIGHTS = Array.from({ length: 14 }, () => Math.floor(25 + Math.random() * 75));
const BAR_DURATIONS = Array.from({ length: 14 }, () => (0.4 + Math.random() * 0.5).toFixed(2));
const BAR_DELAYS = Array.from({ length: 14 }, (_, i) => (i * 0.04).toFixed(2));

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sajeel-nawaz-8394313b3/", icon: <FaLinkedinIn className="w-4 h-4" /> },
  { label: "Instagram", href: "https://www.instagram.com/sajeelx_/", icon: <FaInstagram className="w-4 h-4" /> },
  { label: "Facebook", href: "https://www.facebook.com/mian.sajeel.988", icon: <FaFacebookF className="w-4 h-4" /> },
];

const goTo = (id) => (e) => {
  e.preventDefault();
  scrollToId(id);
};

export default function Home() {
  const audioRef = useRef(null);
  const wasPlaying = useRef(false);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();

  // Profile card tilts gently toward the cursor.
  const tiltX = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Start the music by default. Browsers block sound until the visitor interacts with
  // the page, so if autoplay is refused, start it on their first click, tap or key press.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    const events = ["pointerdown", "keydown", "touchstart"];
    const startOnInteraction = (e) => {
      removeListeners();
      // A first click on the music button is handled by the button itself.
      if (e.target instanceof Element && e.target.closest("[data-music-toggle]")) return;
      if (!audio.paused || userPaused.current) return;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    };
    const removeListeners = () => events.forEach((ev) => window.removeEventListener(ev, startOnInteraction));

    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => events.forEach((ev) => window.addEventListener(ev, startOnInteraction)));

    return removeListeners;
  }, []);

  // Pause while the tab is hidden; resume only if the visitor had it playing.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handle = () => {
      if (document.hidden) {
        wasPlaying.current = !audio.paused;
        audio.pause();
        setPlaying(false);
      } else if (wasPlaying.current) {
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", handle);
    return () => document.removeEventListener("visibilitychange", handle);
  }, []);

  useEffect(() => {
    const handle = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (reduce) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      tiltY.set(nx * 8);
      tiltX.set(-ny * 8);
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, [reduce, tiltX, tiltY]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      userPaused.current = true;
      audio.pause();
      setPlaying(false);
    } else {
      userPaused.current = false;
      audio.volume = 0.5;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const entrance = (delay) => ({
    opacity: ready ? 1 : 0,
    transform: ready ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.7s cubic-bezier(.22,.68,0,1.2) ${delay}s,
                 transform 0.7s cubic-bezier(.22,.68,0,1.2) ${delay}s`,
  });

  return (
    <>
      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0px);  }
          50%      { transform: translateY(-10px); }
        }
        @keyframes barPulse {
          0%,100% { transform: scaleY(0.25); }
          50%      { transform: scaleY(1);    }
        }
        @keyframes dotPing {
          0%,100% { opacity:1; transform:scale(1);   }
          50%      { opacity:.4; transform:scale(1.6); }
        }
        @keyframes scrollCue {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100%);  }
        }

        .card-entrance {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.8s cubic-bezier(.22,.68,0,1.2) 0.5s,
                      transform 0.8s cubic-bezier(.22,.68,0,1.2) 0.5s;
        }
        .card-entrance.ready {
          opacity: 0.92;
          transform: translateY(0);
          animation: float 5s ease-in-out 1.3s infinite;
        }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .stat-card { position:relative; overflow:hidden; }
        .stat-card::after {
          content:''; position:absolute; inset:0;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%);
          background-size:200% 100%; opacity:0; transition:opacity 0.3s;
        }
        .stat-card:hover::after { opacity:1; animation:shimmer 0.7s ease forwards; }

        .tag-pill { transition: border-color .25s, transform .25s, color .25s; }
        .tag-pill:hover { border-color:rgba(255,255,255,.7); color:#fff; transform:translateY(-2px); }

        .contact-btn { transition: background .25s, box-shadow .25s, transform .2s; }
        .contact-btn:hover { background:rgba(255,255,255,.1); box-shadow:0 0 20px rgba(255,255,255,.08); transform:scale(1.02); }

        .social-icon { transition: color .2s, border-color .2s, transform .2s, box-shadow .2s; }
        .social-icon:hover { transform:translateY(-3px) scale(1.12); box-shadow:0 4px 14px rgba(255,255,255,.1); }

        .music-bar { transform-origin:bottom; border-radius:9999px; background:rgba(255,255,255,.35); }
        .music-bar.active { animation: barPulse var(--dur) ease-in-out var(--delay) infinite; }

        .scroll-cue-line { position:relative; width:1px; height:44px; overflow:hidden; background:rgba(255,255,255,.18); }
        .scroll-cue-line::after {
          content:''; position:absolute; inset:0; background:rgba(255,255,255,.8);
          animation: scrollCue 1.8s cubic-bezier(.65,0,.35,1) infinite;
        }

        .cursor-glow {
          pointer-events:none; position:fixed; border-radius:50%;
          width:380px; height:380px;
          background: radial-gradient(circle, rgba(180,100,60,.13) 0%, transparent 70%);
          transform:translate(-50%,-50%);
          transition: left .08s linear, top .08s linear;
          z-index:5; mix-blend-mode:screen;
          display: none;
        }
        @media (min-width: 1024px) {
          .cursor-glow { display: block; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration:.01ms !important; transition-duration:.01ms !important; }
        }
      `}</style>

      <div className="cursor-glow" style={{ left: cursorPos.x, top: cursorPos.y }} />

      <div
        id="home"
        className="relative min-h-screen w-full overflow-hidden font-body flex flex-col"
        style={{ backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <audio ref={audioRef} src={music} loop preload="auto" />

        <main className="relative z-10 flex-1 flex items-start justify-between px-4 sm:px-6 md:px-8 pt-28 sm:pt-24 pb-10">
          <div className="flex flex-col gap-5 sm:gap-6 md:gap-7 mt-16 sm:mt-24 lg:mt-32 max-w-xl w-full lg:w-auto">

            <p style={entrance(0.05)} className="flex items-center gap-2 text-white/60 text-xs sm:text-sm tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-white/60 inline-block"
                style={{ animation:"dotPing 2.5s ease-in-out infinite" }} />
              Introduction
            </p>

            <h1 style={entrance(0.2)} className="font-display text-white text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-light leading-[1.08] tracking-[-0.03em]">
              Passion meets code,<br />
              creativity meets<br />
              design.
            </h1>

            <div style={entrance(0.35)} className="flex flex-wrap gap-2">
              {["Full Stack Development","UI/UX Design","Database Design","Webflow Development"].map((tag) => (
                <span key={tag} className="tag-pill px-2.5 sm:px-3 py-1 rounded-full border border-white/30 text-white/80 text-[11px] sm:text-xs cursor-default">
                  {tag}
                </span>
              ))}
            </div>

            <div style={entrance(0.5)} className="flex flex-row gap-3 sm:gap-4 mt-2">
              <div className="stat-card bg-white rounded-2xl px-4 sm:px-5 py-3 sm:py-4 flex-1 sm:min-w-[200px] sm:flex-none h-[110px] sm:h-[140px] flex flex-col justify-between cursor-default">
                <div className="flex items-center justify-between">
                  <p className="text-gray-400 text-[11px] sm:text-xs mb-1">Projects</p>
                  <BlackLogoIcon size={16} />
                </div>
                <p className="font-display text-gray-900 text-2xl sm:text-3xl font-semibold">10+</p>
              </div>
              <div className="stat-card rounded-2xl px-4 sm:px-5 py-3 sm:py-4 flex-1 sm:min-w-[200px] sm:flex-none bg-[#1e0c09] opacity-80 h-[110px] sm:h-[140px] flex flex-col justify-between cursor-default">
                <div className="flex items-center justify-between">
                  <p className="text-white/50 text-[11px] sm:text-xs">Success Rate</p>
                  <LogoIcon size={16} />
                </div>
                <p className="font-display text-white text-2xl sm:text-3xl font-semibold mt-1">98%</p>
              </div>
            </div>
          </div>

          {/* Profile card */}
          <motion.div className="hidden lg:block mt-20 shrink-0" style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}>
            <div className={`flex flex-col rounded-3xl overflow-hidden w-72 shadow-2xl bg-[#1e0c09] card-entrance${ready ? " ready" : ""}`}>
              <div className="flex items-center justify-between px-4 pt-4 pb-2">
                <LogoIcon size={30} />
                <span className="flex items-center gap-1.5 text-xs text-white/70 border border-white/20 rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ animation: "dotPing 1.8s ease-in-out infinite" }} />
                  Available
                </span>
              </div>

              <div className="group/photo relative mx-4 mt-2 aspect-[864/1146] rounded-2xl overflow-hidden ring-1 ring-white/10">
                <img
                  src={profileImage}
                  alt="Sajeel Nawaz"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.12] origin-[50%_30%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/photo:scale-[1.16]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#1e0c09]/70 to-transparent" aria-hidden="true" />
              </div>

              <div className="px-4 pt-4 pb-3 text-center">
                <p className="text-white font-semibold tracking-widest text-sm uppercase">Sajeel Nawaz</p>
                <p className="text-white/50 text-xs mt-1">Full-stack developer · Lahore</p>
              </div>

              {/* Compact, optional music toggle */}
              <button
                type="button"
                onClick={togglePlay}
                data-music-toggle
                aria-label={playing ? "Pause music" : "Play music"}
                className="focus-ring mx-4 flex items-center gap-3 rounded-full bg-white/10 hover:bg-white/15 pl-1.5 pr-4 py-1.5 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                  {playing ? <HiMiniPause className="w-3.5 h-3.5" /> : <HiMiniPlay className="w-3.5 h-3.5" />}
                </span>
                <span className="text-white/70 text-[11px] truncate">{playing ? "Beanie · Piano" : "Play some music"}</span>
                <span className="ml-auto flex items-end gap-0.5 h-3.5 w-12" aria-hidden="true">
                  {BAR_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      className={`flex-1 music-bar${playing ? " active" : ""}`}
                      style={{ height: `${h}%`, "--dur": `${BAR_DURATIONS[i]}s`, "--delay": `${BAR_DELAYS[i]}s` }}
                    />
                  ))}
                </span>
              </button>

              <div className="flex items-center justify-center gap-3 py-4">
                {SOCIALS.map(({ label, href, icon }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="social-icon w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50"
                  >
                    {icon}
                  </a>
                ))}
              </div>

              <div className="px-4 pb-5">
                <button
                  onClick={() => scrollToId("contact")}
                  className="contact-btn w-full flex items-center justify-between border border-white/15 rounded-full px-4 py-2.5 text-white/80 text-sm group">
                  <span>Contact Now</span>
                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-gray-900 group-hover:scale-110"
                    style={{ transition:"transform 0.2s" }}>
                    <HiArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </main>

        {/* Scroll cue */}
        <a
          href="#projects"
          onClick={goTo("projects")}
          style={entrance(0.9)}
          className="focus-ring hidden md:flex relative z-10 mx-auto mb-8 flex-col items-center gap-3 text-white/60 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors"
        >
          Scroll
          <span className="scroll-cue-line" aria-hidden="true" />
          <span className="sr-only">to projects</span>
        </a>

        {/* Compact profile summary below lg, where the side card is hidden */}
        <div className="lg:hidden relative z-10 flex items-center gap-3 mx-4 sm:mx-6 mb-8 rounded-2xl bg-[#1e0c09]/90 border border-white/10 px-4 py-3">
          <LogoIcon size={26} />
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-semibold tracking-widest uppercase truncate">Sajeel Nawaz</p>
            <p className="text-white/50 text-[11px]">Lahore, Pakistan</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {SOCIALS.map(({ label, href, icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/70"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
