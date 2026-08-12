"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { SITE } from "@/lib/data";

export default function ResumeCTA() {
  return (
    <section className="section-shell py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl border border-signal/30 bg-gradient-to-br from-ink-800/80 to-ink-900/80 p-10 sm:p-14 text-center shadow-glass"
      >
        <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-signal/20 blur-3xl" />
        <h2 className="relative font-display text-2xl sm:text-3xl font-semibold text-white">
          Want to know more about me?
        </h2>
        <p className="relative mt-3 max-w-xl mx-auto text-fog-400">
          Explore my resume for a detailed overview of my education, technical skills, projects,
          certifications and activities.
        </p>
        <a
          href={SITE.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-signal px-7 py-3 text-sm font-medium text-white transition hover:bg-signal-soft"
        >
          <Download size={16} />
          Download Resume
        </a>
      </motion.div>
    </section>
  );
}
