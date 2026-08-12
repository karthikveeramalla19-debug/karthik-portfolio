"use client";

import { motion } from "framer-motion";
import { HACKATHON_INTERESTS } from "@/lib/data";

export default function Hackathons() {
  return (
    <section id="hackathons" className="section-shell py-24 md:py-32">
      <p className="eyebrow">04 · Activity</p>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
        Hackathons &amp; Technical Activities
      </h2>
      <p className="mt-4 max-w-2xl text-fog-300 leading-relaxed">
        I actively participate in hackathons and technical events to explore ideas, collaborate
        with others and build practical prototypes.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-8 flex flex-wrap gap-2"
      >
        {HACKATHON_INTERESTS.map((interest) => (
          <span
            key={interest}
            className="rounded-full border border-ink-border bg-ink-800/50 px-3.5 py-1.5 text-xs text-fog-300"
          >
            {interest}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
