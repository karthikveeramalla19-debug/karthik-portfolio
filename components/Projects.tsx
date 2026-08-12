import { PROJECTS } from "@/lib/data";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="section-shell py-24 md:py-32">
      <p className="eyebrow">03 · Work</p>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-white">
        Featured Projects
      </h2>
      <p className="mt-3 max-w-xl text-fog-500">
        Real projects built while learning — from a college network system to data analytics and
        hardware experiments.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
