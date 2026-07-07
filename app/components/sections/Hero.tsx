"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { ArrowDown, Mail, Download, ChevronRight } from "lucide-react";

const terminalLines = [
  { prompt: "~", cmd: "whoami", delay: 0.6 },
  { prompt: "~", cmd: null, output: "saif-eddine-harbaoui", delay: 0.9 },
  { prompt: "~", cmd: "cat stack.json", delay: 1.2 },
  { prompt: null, cmd: null, output: '{ "backend": ["FastAPI","Node.js"],', delay: 1.4 },
  { prompt: null, cmd: null, output: '  "frontend": ["Angular","Flutter"],', delay: 1.5 },
  { prompt: null, cmd: null, output: '  "infra": ["Docker","RHEL","CI/CD"] }', delay: 1.6 },
  { prompt: "~", cmd: "echo $STATUS", delay: 1.9 },
  { prompt: null, cmd: null, output: "open to remote opportunities ✓", isAccent: true, delay: 2.1 },
];

export function Hero() {
  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden mesh-bg noise-overlay"
      aria-label="Hero section"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial gradient accent top-left */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)",
          transform: "translate(-30%, -30%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column — Text */}
          <div>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-2 mb-5"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: "#10b981" }}
              />
              <span
                className="font-mono text-sm tracking-widest uppercase"
                style={{ color: "var(--color-text-muted)" }}
              >
                Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-3 leading-[1.05]"
              style={{ color: "var(--color-text-primary)" }}
            >
              Saif Eddine
              <br />
              <span className="gradient-text-blue">Harbaoui</span>
            </motion.h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="text-lg font-medium mb-4"
              style={{ color: "var(--color-accent-light)" }}
            >
              Full Stack Developer · DevOps · RHCSA
            </motion.p>

            {/* Value prop */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
              style={{ color: "var(--color-text-muted)" }}
            >
              I build scalable web &amp; mobile applications with a{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                security-first, Linux-native mindset
              </span>
              .
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <button
                onClick={() => handleScroll("projects")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200"
                style={{
                  background: "var(--color-accent)",
                  color: "#fff",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-accent-dark)";
                  e.currentTarget.style.boxShadow = "0 0 30px rgba(59,130,246,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--color-accent)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                id="hero-view-projects"
              >
                View Projects
                <ChevronRight size={15} />
              </button>

              <a
                href="/cv.pdf"
                download
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200"
                style={{
                  background: "rgba(59,130,246,0.08)",
                  border: "1px solid rgba(59,130,246,0.25)",
                  color: "#60a5fa",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(59,130,246,0.15)";
                  e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(59,130,246,0.08)";
                  e.currentTarget.style.borderColor = "rgba(59,130,246,0.25)";
                }}
                id="hero-download-cv"
              >
                <Download size={14} />
                Download CV
              </a>

              <button
                onClick={() => handleScroll("contact")}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors duration-200"
                style={{
                  background: "transparent",
                  border: "1px solid var(--color-border-light)",
                  color: "var(--color-text-muted)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-accent)";
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border-light)";
                  e.currentTarget.style.color = "var(--color-text-muted)";
                }}
                id="hero-contact"
              >
                <Mail size={14} />
                Contact
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex items-center gap-5"
            >
              {[
                { href: "https://github.com/saif-ha",       icon: <FaGithub size={18} />,   label: "GitHub" },
                { href: "https://www.linkedin.com/in/harbaoui-saifeddine29/", icon: <FaLinkedinIn size={18} />, label: "LinkedIn" },
                { href: "mailto:harbaoui-saif29@outlook.com", icon: <Mail size={18} />,   label: "Email" },
              ].map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="transition-colors duration-200"
                  style={{ color: "var(--color-text-dim)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent-light)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-dim)")}
                >
                  {icon}
                </a>
              ))}
              <div className="h-4 w-px mx-1" style={{ background: "var(--color-border)" }} />
              <span className="font-mono text-xs" style={{ color: "var(--color-text-dim)" }}>
                Tunisia · Remote
              </span>
            </motion.div>
          </div>

          {/* Right column — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden lg:block"
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "rgba(10,15,30,0.9)",
                border: "1px solid rgba(255,255,255,0.07)",
                boxShadow: "0 0 80px rgba(59,130,246,0.08), 0 40px 80px rgba(0,0,0,0.5)",
              }}
            >
              {/* Terminal title bar */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b"
                style={{
                  background: "rgba(17,24,39,0.6)",
                  borderColor: "rgba(255,255,255,0.05)",
                }}
              >
                <div className="terminal-dot" style={{ background: "#ef4444" }} />
                <div className="terminal-dot" style={{ background: "#f59e0b" }} />
                <div className="terminal-dot" style={{ background: "#10b981" }} />
                <span
                  className="ml-3 font-mono text-xs"
                  style={{ color: "var(--color-text-dim)" }}
                >
                  saif@portfolio ~ zsh
                </span>
              </div>

              {/* Terminal body */}
              <div className="p-6 font-mono text-sm leading-8 min-h-[280px]">
                {terminalLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: line.delay, duration: 0.3 }}
                    className="flex gap-2"
                  >
                    {line.prompt && (
                      <span style={{ color: "#10b981" }}>
                        {line.prompt} <span style={{ color: "#60a5fa" }}>❯</span>
                      </span>
                    )}
                    {line.cmd && (
                      <span style={{ color: "var(--color-text-secondary)" }}>{line.cmd}</span>
                    )}
                    {line.output && (
                      <span
                        style={{
                          color: line.isAccent ? "#34d399" : "var(--color-text-muted)",
                          paddingLeft: line.prompt ? undefined : "3.5rem",
                        }}
                      >
                        {line.output}
                      </span>
                    )}
                  </motion.div>
                ))}

                {/* Cursor */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.4 }}
                  className="flex gap-2"
                >
                  <span style={{ color: "#10b981" }}>
                    ~ <span style={{ color: "#60a5fa" }}>❯</span>
                  </span>
                  <span
                    className="cursor-blink inline-block w-2 h-4 mt-1 rounded-sm"
                    style={{ background: "var(--color-accent-light)" }}
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        onClick={() => handleScroll("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 transition-opacity duration-200 hover:opacity-70"
        aria-label="Scroll to about section"
      >
        <span
          className="font-mono text-[10px] tracking-widest uppercase"
          style={{ color: "var(--color-text-dim)" }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} style={{ color: "var(--color-text-dim)" }} />
        </motion.div>
      </motion.button>
    </section>
  );
}
