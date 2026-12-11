import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { HiArrowUpRight, HiArrowRight } from "react-icons/hi2";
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
      await emailjs.sendForm("service_288eg8a", "template_ugvt7gh", formRef.current, "LVp2M-1kr_2Jo9iAF");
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
    <section id="contact" className="bg-flame text-ink font-body py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 mt-12 md:mt-16">
          <FadeUp className="lg:col-span-5 flex flex-col">
            <p className="text-[17px] leading-8 text-ink/80 max-w-md">
              Tell me what you’re building: a new product, a feature for an existing one, or an app that needs to reach the store.
              I’ll reply as soon as I can.
            </p>

            <div className="mt-9 mb-14">
              <Magnetic strength={0.4}>
                <RollButton href={`mailto:${EMAIL}`} label="Get in touch" icon={HiArrowUpRight} />
              </Magnetic>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 mt-auto border-t border-ink/20 lg:mr-6">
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
              className="bg-paper rounded-[28px] p-6 sm:p-10 flex flex-col gap-8 shadow-[0_30px_70px_-40px_rgba(42,27,23,0.4)]"
            >
              <div className="flex items-center justify-between">
                <p className="font-display font-semibold text-xl tracking-[-0.015em]">Send a message</p>
                <span className="font-body text-[11px] uppercase tracking-[0.18em] text-stone">All fields required</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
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

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-5">
                <div aria-live="polite" className="text-sm min-h-[20px]">
                  {status === "success" && <p className="text-green-700 font-medium">Message sent. I’ll get back to you soon.</p>}
                  {status === "error" && <p className="text-rust font-medium">Something went wrong. Please email me directly.</p>}
                </div>
                <Magnetic strength={0.4}>
                  <RollButton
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
