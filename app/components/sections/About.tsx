"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedSection } from "../ui/AnimatedSection";
import { SectionHeading } from "../ui/SectionHeading";
import { Shield, Globe, Server, Code2 } from "lucide-react";

const highlights = [
  {
    icon: <Code2 size={18} />,
    label: "Full Stack",
    description: "Python · FastAPI · Angular · Flutter",
    color: "#60a5fa",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    icon: <Server size={18} />,
    label: "DevOps",
    description: "Docker · CI/CD · GitHub Actions",
    color: "#34d399",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.2)",
  },
  {
    icon: <Shield size={18} />,
    label: "Security",
    description: "RHCSA · OWASP · Linux Hardening",
    color: "#f87171",
    bg: "rgba(239,68,68,0.1)",
    border: "rgba(239,68,68,0.2)",
  },
  {
    icon: <Globe size={18} />,
    label: "Remote-Ready",
    description: "Arabic · French · English",
    color: "#fbbf24",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
  },
];

export function About() {
  return (
    <section id="about" className="section" aria-label="About section">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Text */}
          <div>
            <SectionHeading
              eyebrow="About me"
              title="Engineer by trade, problem solver by nature"
            />

            <div className="space-y-4" style={{ color: "var(--color-text-muted)" }}>
              <AnimatedSection delay={0.1}>
                <p className="text-base leading-relaxed">
                  I&apos;m Saif Eddine Harbaoui, a Software Engineer from Tunisia with a
                  Bachelor&apos;s in Computer Science (Software Engineering) and a strong
                  focus on full-stack web development, mobile applications, and Linux
                  infrastructure.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <p className="text-base leading-relaxed">
                  My work spans the entire stack — from designing REST and WebSocket APIs
                  with Python/FastAPI, to building rich Angular dashboards and
                  cross-platform Flutter apps. I&apos;m equally comfortable in the terminal,
                  where years of Linux administration and Docker work have given me a
                  reliable, automation-first deployment philosophy.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.3}>
                <p className="text-base leading-relaxed">
                  Security is not an afterthought in my work. Holding a{" "}
                  <span style={{ color: "#f87171", fontWeight: 600 }}>
                    Red Hat Certified System Administrator (RHCSA)
                  </span>{" "}
                  certification, I apply OWASP best practices, secure system
                  configurations, and network-level thinking to everything I build.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.4}>
                <p className="text-base leading-relaxed">
                  I am actively seeking remote or international opportunities where I can
                  contribute meaningful engineering work, grow within strong teams, and
                  ship products that matter.
                </p>
              </AnimatedSection>
            </div>
          </div>

          {/* Right — Profile photo + Highlight cards */}
          <div className="flex flex-col gap-5">

            {/* Profile photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative flex justify-center"
            >
              {/* Outer glow ring */}
              <div
                className="relative rounded-2xl p-1"
                style={{
                  background: "linear-gradient(135deg, rgba(59,130,246,0.5), rgba(167,139,250,0.3), rgba(59,130,246,0.1))",
                }}
              >
                {/* Inner frame */}
                <div
                  className="relative rounded-xl overflow-hidden"
                  style={{ width: "100%", maxWidth: "320px", aspectRatio: "1/1" }}
                >
                  <Image
                    src="/profile.png"
                    alt="Saif Eddine Harbaoui — Full Stack Developer"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 320px"
                    priority
                  />
                  {/* Subtle overlay gradient at bottom */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: "linear-gradient(to top, rgba(10,15,30,0.4) 0%, transparent 50%)",
                    }}
                  />
                </div>
              </div>

              {/* Floating status badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap"
                style={{
                  background: "rgba(10,15,30,0.95)",
                  border: "1px solid rgba(16,185,129,0.4)",
                  boxShadow: "0 0 20px rgba(16,185,129,0.15)",
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "#10b981", boxShadow: "0 0 8px #10b981" }}
                />
                <span style={{ color: "#34d399" }}>Available · Remote</span>
              </motion.div>
            </motion.div>

            {/* Spacer for floating badge */}
            <div className="h-2" />

            {/* Highlight cards grid */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.08 + 0.2, duration: 0.5 }}
                  whileHover={{ y: -3 }}
                  className="group relative rounded-xl p-4 transition-all duration-300"
                  style={{
                    background: "rgba(13,21,38,0.7)",
                    border: `1px solid var(--color-border)`,
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ boxShadow: `inset 0 0 0 1px ${item.border}` }}
                  />
                  <div
                    className="flex items-center justify-center w-9 h-9 rounded-xl mb-2.5"
                    style={{ background: item.bg, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className="text-xs font-bold mb-1"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    {item.label}
                  </h3>
                  <p
                    className="font-mono text-[10px] leading-relaxed"
                    style={{ color: "var(--color-text-dim)" }}
                  >
                    {item.description}
                  </p>
                </motion.div>
              ))}

              {/* RHCSA Featured badge — full width */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="col-span-2 rounded-xl p-4 flex items-center gap-3"
                style={{
                  background: "rgba(239,68,68,0.06)",
                  border: "1px solid rgba(239,68,68,0.2)",
                }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl"
                  style={{ background: "rgba(239,68,68,0.12)" }}
                >
                  <span className="text-xl" role="img" aria-label="Red Hat">🎓</span>
                </div>
                <div>
                  <p
                    className="font-mono text-[10px] tracking-widest uppercase mb-0.5"
                    style={{ color: "#f87171" }}
                  >
                    Red Hat Certified
                  </p>
                  <p
                    className="text-xs font-bold"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    System Administrator (RHCSA)
                  </p>
                  <p
                    className="font-mono text-[10px] mt-0.5"
                    style={{ color: "var(--color-text-dim)" }}
                  >
                    EX200 · Red Hat, Inc.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
