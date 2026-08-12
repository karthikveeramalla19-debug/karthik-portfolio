import { Github, Linkedin, FileText } from "lucide-react";
import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-ink-border">
      <div className="section-shell py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <div className="font-display text-lg font-semibold text-white">
            {SITE.name}
            <span className="text-signal">.</span>
          </div>
          <p className="text-sm text-fog-500 mt-1">AI/ML Developer | Computer Science Student</p>
          <p className="text-xs text-fog-600 mt-1">Learning. Building. Improving.</p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-fog-500 transition hover:text-white"
          >
            <Github size={18} />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-fog-500 transition hover:text-white"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={SITE.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className="text-fog-500 transition hover:text-white"
          >
            <FileText size={18} />
          </a>
        </div>
      </div>
      <div className="section-shell pb-8 text-center text-xs text-fog-600 sm:text-left">
        © 2026 {SITE.name}. All rights reserved.
      </div>
    </footer>
  );
}
