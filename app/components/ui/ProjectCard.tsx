"use client";

import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, FolderOpen } from "lucide-react";
import { Project } from "@/data/projects";

const techColorMap: Record<string, { bg: string; text: string }> = {
  blue:   { bg: "rgba(59,130,246,0.12)",  text: "#60a5fa" },
  violet: { bg: "rgba(139,92,246,0.12)",  text: "#a78bfa" },
  cyan:   { bg: "rgba(6,182,212,0.12)",   text: "#22d3ee" },
  green:  { bg: "rgba(16,185,129,0.12)",  text: "#34d399" },
  orange: { bg: "rgba(249,115,22,0.12)",  text: "#fb923c" },
  amber:  { bg: "rgba(245,158,11,0.12)",  text: "#fbbf24" },
  red:    { bg: "rgba(239,68,68,0.12)",   text: "#f87171" },
  rose:   { bg: "rgba(244,63,94,0.12)",   text: "#fb7185" },
  default:{ bg: "rgba(107,114,128,0.12)", text: "#9ca3af" },
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: "rgba(13,21,38,0.8)",
        border: "1px solid var(--color-border)",
      }}
    >
      {/* Hover border glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ boxShadow: "inset 0 0 0 1px rgba(59,130,246,0.35), 0 0 40px rgba(59,130,246,0.08)" }}
      />

      {/* Image / Placeholder */}
      <div
        className="relative w-full aspect-video overflow-hidden"
        style={{ background: "rgba(10,15,30,0.9)" }}
      >
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          /* Elegant placeholder */
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 relative">
            {/* Grid lines */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-accent) 1px, transparent 1px), linear-gradient(90deg, var(--color-accent) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            {/* Center icon */}
            <div
              className="relative z-10 flex flex-col items-center gap-2 opacity-30"
            >
              <FolderOpen size={36} color="var(--color-accent-light)" />
              <p
                className="font-mono text-xs tracking-widest uppercase"
                style={{ color: "var(--color-accent-light)" }}
              >
                screenshot placeholder
              </p>
            </div>
            {/* Corner label */}
            <div
              className="absolute bottom-3 right-3 font-mono text-[10px] opacity-20"
              style={{ color: "var(--color-accent-light)" }}
            >
              replace with /public/projects/{project.id}.png
            </div>
          </div>
        )}

        {project.featured && (
          <div
            className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-mono text-[10px] tracking-widest uppercase"
            style={{
              background: "rgba(59,130,246,0.15)",
              border: "1px solid rgba(59,130,246,0.35)",
              color: "#60a5fa",
            }}
          >
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3
          className="text-lg font-bold mb-2 tracking-tight group-hover:transition-colors duration-200"
          style={{ color: "var(--color-text-primary)" }}
        >
          {project.title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-4 flex-1"
          style={{ color: "var(--color-text-muted)" }}
        >
          {project.longDescription}
        </p>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => {
            const colorKey = project.techColors?.[t] ?? "default";
            const palette = techColorMap[colorKey] ?? techColorMap.default;
            return (
              <span
                key={t}
                className="font-mono text-[11px] px-2 py-0.5 rounded-md"
                style={{ background: palette.bg, color: palette.text }}
              >
                {t}
              </span>
            );
          })}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium transition-colors duration-200"
            style={{ color: "var(--color-text-muted)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent-light)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
            aria-label={`${project.title} GitHub repository`}
          >
            <FaGithub size={15} />
            GitHub
          </a>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--color-text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent-light)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-muted)")}
              aria-label={`${project.title} live demo`}
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          ) : (
            <span
              className="flex items-center gap-1.5 text-sm italic"
              style={{ color: "var(--color-text-dim)" }}
            >
              <ExternalLink size={14} />
              Demo soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
