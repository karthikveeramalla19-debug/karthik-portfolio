"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, FileText } from "lucide-react";
import { SITE } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section-shell py-24 md:py-32">
      <p className="eyebrow">08 · Contact</p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white text-balance"
      >
        Let&apos;s Build Something Together
      </motion.h2>
      <p className="mt-4 max-w-xl text-fog-300 leading-relaxed">
        I&apos;m always interested in learning opportunities, internships, AI/ML projects,
        hackathons and collaborative technical projects.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={`mailto:${SITE.email}`}
          className="glass-card group flex items-center gap-3 rounded-2xl p-5 shadow-glass transition hover:border-signal/50"
        >
          <Mail size={18} className="text-signal-soft" />
          <div>
            <div className="text-sm text-fog-100">Email me</div>
            <div className="text-xs text-fog-600">{SITE.email}</div>
          </div>
        </a>
        <a
          href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
          className="glass-card group flex items-center gap-3 rounded-2xl p-5 shadow-glass transition hover:border-signal/50"
        >
          <Phone size={18} className="text-signal-soft" />
          <div>
            <div className="text-sm text-fog-100">Call me</div>
            <div className="text-xs text-fog-600">{SITE.phone}</div>
          </div>
        </a>
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card group flex items-center gap-3 rounded-2xl p-5 shadow-glass transition hover:border-signal/50"
        >
          <Github size={18} className="text-signal-soft" />
          <div>
            <div className="text-sm text-fog-100">GitHub</div>
            <div className="text-xs text-fog-600">@karthikveeramalla19-debug</div>
          </div>
        </a>
        <a
          href={SITE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-card group flex items-center gap-3 rounded-2xl p-5 shadow-glass transition hover:border-signal/50"
        >
          <Linkedin size={18} className="text-signal-soft" />
          <div>
            <div className="text-sm text-fog-100">LinkedIn</div>
            <div className="text-xs text-fog-600">v-karthik19</div>
          </div>
        </a>
      </div>

      <a
        href={SITE.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-sm text-fog-500 transition hover:text-white"
      >
        <FileText size={15} />
        View resume
      </a>
    </section>
  );
}
