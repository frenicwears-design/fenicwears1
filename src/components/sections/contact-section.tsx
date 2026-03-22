"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { contactChannels } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <section className="section-shell py-6 sm:py-8">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[0.88fr_1.12fr]">
        <Reveal className="luxury-panel rounded-[1.75rem] p-5 sm:p-6">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#FF2E2E]">
            Support
          </p>
          <h2 className="mt-2 display-font text-[clamp(1.8rem,7vw,3rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-white">
            Need a bulk order or custom drop?
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/64">
            Reach out for collabs, wholesale, or custom capsule planning. The
            form stays simple and mobile-friendly so it feels like part of the
            store, not a separate portfolio page.
          </p>

          <div className="mt-6 grid gap-3">
            {contactChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                data-cursor="hover"
                className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 transition hover:border-[#FF2E2E]/40"
              >
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-white/42">
                  {channel.label}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {channel.value}
                </p>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <form
            onSubmit={handleSubmit}
            className="luxury-panel rounded-[1.75rem] p-5 sm:p-6"
          >
            <div className="grid gap-4">
              <label className="space-y-2">
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-white/42">
                  Name
                </span>
                <input
                  type="text"
                  required
                  className="focus-line min-h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white placeholder:text-white/28"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-2">
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-white/42">
                  Email
                </span>
                <input
                  type="email"
                  required
                  className="focus-line min-h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-sm text-white placeholder:text-white/28"
                  placeholder="you@example.com"
                />
              </label>
              <label className="space-y-2">
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-white/42">
                  Message
                </span>
                <textarea
                  required
                  rows={4}
                  className="focus-line w-full rounded-[1.4rem] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/28"
                  placeholder="Tell us what you need."
                />
              </label>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                className="min-h-12 rounded-2xl bg-[#FF2E2E] px-5 text-sm font-semibold uppercase tracking-[0.18em] text-white"
              >
                Send message
              </motion.button>
            </div>

            <AnimatePresence>
              {sent ? (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 rounded-2xl border border-[#FF2E2E]/30 bg-[#FF2E2E]/10 px-4 py-3 text-sm text-white"
                >
                  Message queued. We&apos;ll get back to you with next steps.
                </motion.p>
              ) : null}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
