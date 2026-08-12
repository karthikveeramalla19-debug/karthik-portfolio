"use client";

import { motion } from "framer-motion";
import { LEARNING_JOURNEY } from "@/lib/data";

export default function LearningJourney() {
  return (
    <section className="section-shell py-24 md:py-32">
      <p className="eyebrow">07 · Path</p>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
        My Learning Journey
      </h2>
      <p className="mt-4 max-w-2xl text-fog-300 leading-relaxed">
        I believe the best way to learn technology is by building. My learning journey combines
        structured study with hands-on projects, experimentation and problem solving.
      </p>

      <div className="mt-12 flex flex-wrap items-stretch gap-3">
        {LEARNING_JOURNEY.map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3"
          >
            <div className="glass-card rounded-full px-5 py-3 text-sm text-fog-100 shadow-glass whitespace-nowrap">
              {step}
            </div>
            {i < LEARNING_JOURNEY.length - 1 && (
              <span className="text-signal-soft/50" aria-hidden="true">
                &#8594;
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
