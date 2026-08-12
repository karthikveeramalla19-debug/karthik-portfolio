"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import ProjectImage from "./ProjectImage";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isFeatured = project.featured;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-3xl border shadow-glass transition-colors ${
        isFeatured
          ? "border-signal/40 bg-gradient-to-br from-ink-800/90 to-ink-900/90 md:col-span-2"
          : "border-ink-border bg-ink-850/60 hover:border-signal/30"
      }`}
    >
      {isFeatured && (
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-signal/20 blur-3xl" />
      )}

      <div className="relative p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            {project.badge && (
              <span className="mb-3 inline-block rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-[11px] uppercase tracking-wide text-ember">
                {project.badge}
              </span>
            )}
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white text-balance">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="mt-4">
          <h4 className="eyebrow mb-1.5">Overview</h4>
          <p className="text-fog-300 leading-relaxed">{project.description}</p>
        </div>

        {project.images.length > 0 && (
          <div
            className={`mt-5 grid gap-3 ${
              project.images.length > 1 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {project.images.map((img) => (
              <ProjectImage key={img.src} src={img.src} label={img.label} />
            ))}
          </div>
        )}

        {project.details?.problem && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="eyebrow mb-1.5">Problem</h4>
              <p className="text-sm text-fog-500 leading-relaxed">{project.details.problem}</p>
            </div>
            <div>
              <h4 className="eyebrow mb-1.5">Solution</h4>
              <p className="text-sm text-fog-500 leading-relaxed">{project.details.solution}</p>
            </div>
          </div>
        )}

        {project.details?.features && (
          <div className="mt-5">
            <h4 className="eyebrow mb-2">Key Features</h4>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {project.details.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-fog-500">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal-soft" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <h4 className="eyebrow mb-2">Technologies</h4>
          <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-ink-border bg-ink-900/60 px-2.5 py-1 text-xs text-fog-500"
            >
              {tech}
            </span>
          ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink-border px-4 py-2 text-sm text-fog-100 transition hover:border-signal/60 hover:text-white"
          >
            <Github size={15} />
            View on GitHub
          </a>
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-sm text-white transition hover:bg-signal-soft"
            >
              Live Demo
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
