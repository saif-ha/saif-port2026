"use client";

import { motion } from "framer-motion";
import { Award, Star } from "lucide-react";
import { Certification } from "@/data/certifications";

const badgeColorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  red:   { bg: "rgba(239,68,68,0.1)",   text: "#f87171", border: "rgba(239,68,68,0.3)",   glow: "rgba(239,68,68,0.15)" },
  blue:  { bg: "rgba(59,130,246,0.1)",  text: "#60a5fa", border: "rgba(59,130,246,0.3)",  glow: "rgba(59,130,246,0.15)" },
  green: { bg: "rgba(16,185,129,0.1)",  text: "#34d399", border: "rgba(16,185,129,0.3)",  glow: "rgba(16,185,129,0.15)" },
};

interface CertBadgeProps {
  cert: Certification;
  index: number;
}

export function CertBadge({ cert, index }: CertBadgeProps) {
  const palette = badgeColorMap[cert.badgeColor] ?? badgeColorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="relative group flex flex-col rounded-2xl p-6 transition-all duration-300"
      style={{
        background: "rgba(13,21,38,0.8)",
        border: `1px solid ${cert.featured ? palette.border : "var(--color-border)"}`,
        boxShadow: cert.featured ? `0 0 40px ${palette.glow}` : undefined,
      }}
    >
      {/* Featured star */}
      {cert.featured && (
        <div
          className="absolute top-4 right-4 flex items-center gap-1 font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full"
          style={{ background: palette.bg, color: palette.text, border: `1px solid ${palette.border}` }}
        >
          <Star size={10} fill="currentColor" />
          Featured
        </div>
      )}

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${palette.border}` }}
      />

      {/* Icon */}
      <div
        className="flex items-center justify-center w-12 h-12 rounded-xl mb-4"
        style={{ background: palette.bg, border: `1px solid ${palette.border}` }}
      >
        <Award size={24} style={{ color: palette.text }} />
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="font-mono text-xs tracking-wider uppercase"
            style={{ color: palette.text }}
          >
            {cert.issuer}
          </span>
          <span className="font-mono text-xs" style={{ color: "var(--color-text-dim)" }}>
            · {cert.year}
          </span>
        </div>

        <h3
          className="text-sm font-bold leading-snug mb-3"
          style={{ color: "var(--color-text-primary)" }}
        >
          {cert.name}
        </h3>

        <p
          className="text-xs leading-relaxed"
          style={{ color: "var(--color-text-muted)" }}
        >
          {cert.description}
        </p>
      </div>
    </motion.div>
  );
}
