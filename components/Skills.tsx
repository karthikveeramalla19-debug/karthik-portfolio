"use client";

import { motion } from "framer-motion";
import { EXPLORING, SKILLS } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section-shell py-24 md:py-32">
      <p className="eyebrow">02 · Skills</p>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
        Technical Skills
      </h2>
      <p className="mt-3 max-w-xl text-fog-500">
        Tools and concepts I use while learning and building — grouped by area, not scored.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
            className="glass-card rounded-2xl p-6 shadow-glass"
          >
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-signal-soft">
              {category.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-ink-border bg-ink-900/60 px-2.5 py-1 text-xs text-fog-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-ink-border bg-ink-900/30 px-5 py-4"
      >
        <span className="eyebrow shrink-0">Exploring</span>
        <div className="flex flex-wrap gap-2">
          {EXPLORING.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-ink-border bg-ink-900/60 px-2.5 py-1 text-xs text-fog-500"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
