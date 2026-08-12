"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, SITE } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section-shell py-24 md:py-32">
      <p className="eyebrow">06 · Education</p>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
        Education
      </h2>

      <div className="mt-10 flex items-center gap-1.5 text-xs text-fog-600">
        <MapPin size={13} />
        {SITE.location}
      </div>

      <ol className="mt-6 relative border-l border-ink-border pl-8">
        {EDUCATION.map((entry, i) => (
          <motion.li
            key={entry.degree + entry.period}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="relative pb-10 last:pb-0"
          >
            <span
              className={`absolute -left-[2.35rem] top-1 flex h-8 w-8 items-center justify-center rounded-full ${
                i === 0
                  ? "bg-signal/15 text-signal-soft border border-signal/40"
                  : "bg-ink-800 text-fog-500 border border-ink-border"
              }`}
            >
              <GraduationCap size={15} />
            </span>

            <div className="glass-card rounded-2xl p-6 shadow-glass">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  {entry.degree}
                </h3>
                <span className="text-xs font-mono text-signal-soft">{entry.period}</span>
              </div>
              <p className="mt-1.5 text-sm text-fog-300">{entry.field}</p>
              {entry.institution && (
                <p className="mt-1 text-sm text-fog-500">{entry.institution}</p>
              )}
              {entry.note && <p className="mt-2 text-xs text-fog-600">{entry.note}</p>}
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
