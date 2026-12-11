import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { HiArrowUpRight, HiArrowRight, HiOutlineEnvelope, HiOutlineMapPin, HiOutlineClock, HiOutlineDocumentDuplicate, HiCheck } from "react-icons/hi2";
import { RevealText, FadeUp, Magnetic, RollButton } from "../component/motion";

const EMAIL = "sajeelnawaz201@gmail.com";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const f = new FormData(formRef.current);
      const first = f.get("from_name")?.trim() || "";
      const last = f.get("last_name")?.trim() || "";
      const name = `${first} ${last}`.trim();
      const email = f.get("Email")?.trim() || "";
      const message = f.get("message")?.trim() || "";
      await emailjs.send(
        "service_zelsjj5",
        "template_v4m50gs",
        {
          // default "Contact Us" template variables
          name,
          email,
          title: `Portfolio enquiry from ${name}`,
          message,
          time: new Date().toLocaleString(),
          // legacy names, in case the template uses them
          from_name: name,
          last_name: last,
          Email: email,
          reply_to: email,
        },
        { publicKey: "LVp2M-1kr_2Jo9iAF" }
      );
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="bg-flame text-ink font-body py-16 sm:py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4 font-body text-[11px] uppercase tracking-[0.22em] text-ink/70">
          <span>(06)</span>
          <span className="text-ink">Contact</span>
          <span className="h-px flex-1 bg-ink/25" aria-hidden="true" />
          <span className="hidden sm:inline">Open to freelance &amp; full-time</span>
        </div>

        <RevealText
          as="h2"
          text={"Let’s build\nsomething *together.*"}
          accentClass="text-paper"
          className="mt-6 font-display font-semibold text-[clamp(2.25rem,4.8vw,4rem)] leading-[1.02] tracking-[-0.03em]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-12 mt-8 sm:mt-12 md:mt-16">
          <FadeUp className="lg:col-span-5 flex flex-col">
            <p className="text-[15px] leading-7 sm:text-[17px] sm:leading-8 text-ink/80 max-w-md">
              Tell me what you’re building: a new product, a feature for an existing one, or an app that needs to reach the store.
              I’ll reply as soon as I can.
            </p>

            <div className="mt-6 sm:mt-9 sm:mb-14">
              <Magnetic strength={0.4} className="max-sm:block">
                <RollButton href={`mailto:${EMAIL}`} label="Get in touch" icon={HiArrowUpRight} className="max-sm:w-full max-sm:justify-between" />
              </Magnetic>
            </div>

            {/* Phone: contact details as one compact card */}
            <ul className="sm:hidden mt-5 rounded-2xl bg-ink/[0.07] ring-1 ring-ink/10 divide-y divide-ink/10">
              <li className="flex items-center gap-3 px-4 py-3.5">
                <HiOutlineEnvelope className="w-[18px] h-[18px] shrink-0 text-ink/70" aria-hidden="true" />
                <a href={`mailto:${EMAIL}`} className="focus-ring flex-1 min-w-0 truncate text-[14px] font-semibold">{EMAIL}</a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="focus-ring shrink-0 inline-flex items-center gap-1 rounded-full bg-paper/80 px-2.5 py-1 text-[11px] font-semibold"
                >
                  {copied ? <HiCheck className="w-3.5 h-3.5" aria-hidden="true" /> : <HiOutlineDocumentDuplicate className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
              </li>
              <li className="flex items-center gap-3 px-4 py-3.5 text-[14px]">
                <HiOutlineMapPin className="w-[18px] h-[18px] shrink-0 text-ink/70" aria-hidden="true" />
                <span className="flex-1">Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 px-4 py-3.5 text-[14px]">
                <HiOutlineClock className="w-[18px] h-[18px] shrink-0 text-ink/70" aria-hidden="true" />
                <span className="flex-1">PKT (UTC+5)</span>
              </li>
            </ul>

            <dl className="hidden sm:grid grid-cols-2 gap-x-6 mt-auto border-t border-ink/20 lg:mr-6">
              <div className="col-span-2 pt-6 pb-6 border-b border-ink/20">
                <dt className="font-body text-[11px] uppercase tracking-[0.2em] text-ink/60">Email</dt>
                <dd className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <a href={`mailto:${EMAIL}`} className="focus-ring draw-link text-base md:text-lg font-semibold break-all">
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="focus-ring font-body text-[11px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink"
                  >
                    <span aria-live="polite">{copied ? "✓ Copied" : "Copy"}</span>
                  </button>
                </dd>
              </div>
              <div className="pt-6">
                <dt className="font-body text-[11px] uppercase tracking-[0.2em] text-ink/60">Based in</dt>
                <dd className="mt-1 font-semibold">Lahore, Pakistan</dd>
              </div>
              <div className="pt-6">
                <dt className="font-body text-[11px] uppercase tracking-[0.2em] text-ink/60">Timezone</dt>
                <dd className="mt-1 font-semibold">PKT (UTC+5)</dd>
              </div>
            </dl>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-paper rounded-[22px] sm:rounded-[28px] p-5 sm:p-10 flex flex-col gap-7 sm:gap-8 shadow-[0_30px_70px_-40px_rgba(42,27,23,0.4)]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-display font-semibold text-xl tracking-[-0.015em]">Send a message</p>
                <span className="font-body text-[11px] uppercase tracking-[0.18em] text-stone">All fields required</span>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:gap-8">
                <label className="block">
                  <span className="font-body text-[11px] uppercase tracking-[0.18em] text-stone">First name</span>
                  <input type="text" name="from_name" required autoComplete="given-name" placeholder="Ali" className="line-field" />
                </label>
                <label className="block">
                  <span className="font-body text-[11px] uppercase tracking-[0.18em] text-stone">Last name</span>
                  <input type="text" name="last_name" required autoComplete="family-name" placeholder="Khan" className="line-field" />
                </label>
              </div>
              <label className="block">
                <span className="font-body text-[11px] uppercase tracking-[0.18em] text-stone">Email</span>
                <input type="email" name="Email" required autoComplete="email" placeholder="you@company.com" className="line-field" />
              </label>
              <label className="block">
                <span className="font-body text-[11px] uppercase tracking-[0.18em] text-stone">Project details</span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="What are you building, and when do you need it?"
                  className="line-field resize-none"
                />
              </label>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-5">
                <div aria-live="polite" className="text-sm min-h-[20px]">
                  {status === "success" && <p className="text-green-700 font-medium">Message sent. I’ll get back to you soon.</p>}
                  {status === "error" && <p className="text-rust font-medium">Something went wrong. Please email me directly.</p>}
                </div>
                <Magnetic strength={0.4} className="max-sm:block">
                  <RollButton
                    className="max-sm:w-full max-sm:justify-between"
                    type="submit"
                    disabled={status === "sending"}
                    label={status === "sending" ? "Sending…" : "Send message"}
                    icon={HiArrowRight}
                    fill="bg-flame"
                    arrowHover="text-ink"
                  />
                </Magnetic>
              </div>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
