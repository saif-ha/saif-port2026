"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Monitor,
  Smartphone,
  Database,
  Box,
  ShieldCheck,
  Layers,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  code:      <Code2 size={16} />,
  server:    <Server size={16} />,
  monitor:   <Monitor size={16} />,
  smartphone:<Smartphone size={16} />,
  database:  <Database size={16} />,
  container: <Box size={16} />,
  shield:    <ShieldCheck size={16} />,
  layers:    <Layers size={16} />,
};

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  blue:   { bg: "rgba(59,130,246,0.1)",  text: "#60a5fa", border: "rgba(59,130,246,0.25)" },
  violet: { bg: "rgba(139,92,246,0.1)",  text: "#a78bfa", border: "rgba(139,92,246,0.25)" },
  cyan:   { bg: "rgba(6,182,212,0.1)",   text: "#22d3ee", border: "rgba(6,182,212,0.25)" },
  green:  { bg: "rgba(16,185,129,0.1)",  text: "#34d399", border: "rgba(16,185,129,0.25)" },
  orange: { bg: "rgba(249,115,22,0.1)",  text: "#fb923c", border: "rgba(249,115,22,0.25)" },
  rose:   { bg: "rgba(244,63,94,0.1)",   text: "#fb7185", border: "rgba(244,63,94,0.25)" },
  amber:  { bg: "rgba(245,158,11,0.1)",  text: "#fbbf24", border: "rgba(245,158,11,0.25)" },
  red:    { bg: "rgba(239,68,68,0.1)",   text: "#f87171", border: "rgba(239,68,68,0.25)" },
};

interface SkillBadgeProps {
  skill: string;
  color?: string;
  index?: number;
}

export function SkillBadge({ skill, color = "blue", index = 0 }: SkillBadgeProps) {
  const palette = colorMap[color] ?? colorMap.blue;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ scale: 1.05, y: -1 }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium font-mono transition-all duration-200 cursor-default select-none"
      style={{
        background: palette.bg,
        color: palette.text,
        border: `1px solid ${palette.border}`,
      }}
    >
      {skill}
    </motion.span>
  );
}

interface SkillGroupCardProps {
  category: string;
  icon: string;
  color: string;
  skills: string[];
  index: number;
}

export function SkillGroupCard({
  category,
  icon,
  color,
  skills,
  index,
}: SkillGroupCardProps) {
  const palette = colorMap[color] ?? colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-xl p-5 transition-all duration-300"
      style={{
        background: "rgba(17,24,39,0.6)",
        border: "1px solid var(--color-border)",
      }}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${palette.border}` }}
      />

      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div
          className="flex items-center justify-center w-8 h-8 rounded-lg"
          style={{ background: palette.bg, color: palette.text }}
        >
          {iconMap[icon] ?? iconMap.layers}
        </div>
        <h3
          className="text-sm font-semibold tracking-wide"
          style={{ color: palette.text }}
        >
          {category}
        </h3>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <SkillBadge key={skill} skill={skill} color={color} index={i} />
        ))}
      </div>
    </motion.div>
  );
}
