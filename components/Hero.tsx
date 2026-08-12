"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { SITE } from "@/lib/data";
import NetworkCanvas from "./NetworkCanvas";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }
  })
};

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
      <div className="absolute inset-0">
        <NetworkCanvas />
        <div className="absolute inset-0 bg-signal-glow" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-950/40 to-ink-950" />
      </div>

      <div className="section-shell relative">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="eyebrow mb-5"
        >
          Learning by building
        </motion.p>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white text-balance"
        >
          {SITE.name}
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-4 font-display text-xl sm:text-2xl text-fog-300"
        >
          AI/ML Developer <span className="text-ink-600 mx-1">·</span> Computer Science Student
        </motion.p>

        <motion.p
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-6 max-w-xl text-base sm:text-lg text-fog-500 leading-relaxed"
        >
          Building practical solutions with Artificial Intelligence, Machine Learning, Data
          Analytics and Software Development.
        </motion.p>

        <motion.p
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-3 max-w-xl text-sm sm:text-base text-fog-600 leading-relaxed"
        >
          B.Tech CSE (AI &amp; ML) student passionate about learning, building and solving
          real-world problems through technology.
        </motion.p>

        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-white transition hover:bg-signal-soft"
          >
            View Projects
            <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </a>
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink-border px-6 py-3 text-sm font-medium text-fog-100 transition hover:border-signal/60 hover:text-white"
          >
            <Download size={16} />
            Download Resume
          </a>
        </motion.div>

        <motion.div
          custom={6}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-8 flex items-center gap-5"
        >
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-fog-500 transition hover:text-white"
          >
            <Github size={20} />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-fog-500 transition hover:text-white"
          >
            <Linkedin size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
