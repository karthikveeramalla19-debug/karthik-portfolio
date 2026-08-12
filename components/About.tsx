"use client";

import { motion } from "framer-motion";
import { CURRENTLY_LEARNING, INTERESTS, STATS } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-shell py-24 md:py-32">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        01 · About
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white"
      >
        About Me
      </motion.h2>

      <div className="mt-10 grid gap-12 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-3 space-y-5 text-fog-300 leading-relaxed"
        >
          <p>
            I&apos;m a Computer Science &amp; Engineering student specializing in Artificial
            Intelligence and Machine Learning at Vignan Institute of Technology and Science. I
            build practical projects that combine software development, networking, data analysis
            and intelligent systems — from a Linux-based captive portal and network monitoring
            system to Arduino hardware and data analytics.
          </p>
          <p>
            I regularly take part in hackathons and technical events, working with Python, Java,
            SQL, Linux and web technologies to turn ideas into working prototypes.
          </p>
          <p>
            Right now I&apos;m focused on strengthening my programming, Data Structures &amp;
            Algorithms, AI/ML and software development fundamentals through hands-on building.
          </p>

          <div className="pt-4">
            <span className="eyebrow">Currently learning</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {CURRENTLY_LEARNING.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-ink-border bg-ink-800/50 px-3 py-1.5 text-xs text-fog-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <span className="eyebrow">Interests</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {INTERESTS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-ember/30 bg-ember/5 px-3 py-1.5 text-xs text-ember/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="md:col-span-2 grid grid-cols-2 gap-4 content-start"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-5 shadow-glass"
            >
              <div className="font-display text-2xl font-semibold text-white">{stat.value}</div>
              <div className="mt-1 text-xs text-fog-500 leading-snug">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
