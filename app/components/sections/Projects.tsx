"use client";

import { SectionHeading } from "../ui/SectionHeading";
import { ProjectCard } from "../ui/ProjectCard";
import { projects } from "@/data/projects";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest     = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section" aria-label="Projects section">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of real-world applications across web, mobile, and infrastructure."
        />

        {/* Featured — 2 col */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Rest — 2 col */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i + featured.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
