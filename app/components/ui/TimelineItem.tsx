"use client";

import { motion } from "framer-motion";
import { Experience } from "@/data/experience";
import { Briefcase, Calendar } from "lucide-react";

interface TimelineItemProps {
  experience: Experience;
  index: number;
  isLast: boolean;
}

const typeColorMap: Record<string, string> = {
  Internship: "blue",
  Freelance:  "green",
  "Full-time": "violet",
};

export function TimelineItem({ experience, index, isLast }: TimelineItemProps) {
  const color = typeColorMap[experience.type] ?? "blue";
  const colorStyle =
    color === "blue"   ? { dot: "#3b82f6", bg: "rgba(59,130,246,0.1)",  text: "#60a5fa",  border: "rgba(59,130,246,0.25)" } :
    color === "green"  ? { dot: "#10b981", bg: "rgba(16,185,129,0.1)",  text: "#34d399",  border: "rgba(16,185,129,0.25)" } :
    color === "violet" ? { dot: "#8b5cf6", bg: "rgba(139,92,246,0.1)",  text: "#a78bfa",  border: "rgba(139,92,246,0.25)" } :
                         { dot: "#3b82f6", bg: "rgba(59,130,246,0.1)",  text: "#60a5fa",  border: "rgba(59,130,246,0.25)" };

  return (
    <div className="relative flex gap-6">
      {/* Timeline spine */}
      <div className="relative flex flex-col items-center">
        {/* Dot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 + 0.2, duration: 0.4 }}
          className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
          style={{
            background: colorStyle.bg,
            border: `1px solid ${colorStyle.border}`,
            boxShadow: `0 0 16px ${colorStyle.bg}`,
          }}
        >
          <Briefcase size={16} style={{ color: colorStyle.text }} />
        </motion.div>

        {/* Line */}
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.4, duration: 0.6 }}
            className="flex-1 w-px mt-2"
            style={{
              background: `linear-gradient(to bottom, ${colorStyle.border}, transparent)`,
              minHeight: "60px",
            }}
          />
        )}
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ delay: index * 0.15 + 0.1, duration: 0.5 }}
        className="flex-1 pb-10"
      >
        <div className="flex flex-wrap items-start gap-x-3 gap-y-1 mb-1">
          <h3
            className="text-base font-bold tracking-tight"
            style={{ color: "var(--color-text-primary)" }}
          >
            {experience.role}
          </h3>
          <span
            className="font-mono text-[11px] px-2 py-0.5 rounded-full"
            style={{
              background: colorStyle.bg,
              color: colorStyle.text,
              border: `1px solid ${colorStyle.border}`,
            }}
          >
            {experience.type}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4">
          <span
            className="text-sm font-semibold"
            style={{ color: colorStyle.text }}
          >
            {experience.company}
          </span>
          <span
            className="flex items-center gap-1.5 font-mono text-xs"
            style={{ color: "var(--color-text-dim)" }}
          >
            <Calendar size={12} />
            {experience.period}
          </span>
        </div>

        <ul className="space-y-1.5">
          {experience.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm leading-relaxed"
              style={{ color: "var(--color-text-muted)" }}
            >
              <span className="mt-2 flex-shrink-0 w-1 h-1 rounded-full" style={{ background: colorStyle.dot }} />
              {bullet}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
