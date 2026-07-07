"use client";

import { AnimatedSection } from "./AnimatedSection";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
}: SectionHeadingProps) {
  return (
    <AnimatedSection className={`mb-14 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <p
          className="font-mono text-sm tracking-widest uppercase mb-3"
          style={{ color: "var(--color-accent)" }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className="text-3xl md:text-4xl font-bold tracking-tight"
        style={{ color: "var(--color-text-primary)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-lg max-w-2xl leading-relaxed"
          style={{
            color: "var(--color-text-muted)",
            marginLeft: centered ? "auto" : undefined,
            marginRight: centered ? "auto" : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
      <div
        className="mt-5 h-px w-16"
        style={{
          background: `linear-gradient(90deg, var(--color-accent), transparent)`,
          marginLeft: centered ? "auto" : undefined,
          marginRight: centered ? "auto" : undefined,
        }}
      />
    </AnimatedSection>
  );
}
