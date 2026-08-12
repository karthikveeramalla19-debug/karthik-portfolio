"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { CERTIFICATIONS } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell py-24 md:py-32">
      <p className="eyebrow">05 · Credentials</p>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
        Certifications &amp; Learning
      </h2>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 3) * 0.08 }}
            className="glass-card flex items-center gap-3 rounded-2xl p-5 shadow-glass"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember/10 text-ember">
              <Award size={16} />
            </div>
            <div className="font-display text-base font-semibold text-white">{cert.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
