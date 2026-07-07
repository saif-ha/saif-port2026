"use client";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{ borderColor: "var(--color-border)", background: "var(--color-navy-950)" }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left — signature */}
        <p
          className="font-mono text-sm"
          style={{ color: "var(--color-text-dim)" }}
        >
          <span style={{ color: "var(--color-text-muted)" }}>Saif Eddine Harbaoui</span>
          {" "}·{" "}
          <span>Built with Next.js & ♥</span>
          {" "}·{" "}
          <span>{year}</span>
        </p>

        {/* Right — social icons */}
        <div className="flex items-center gap-4">
          {[
            {
              href: "https://github.com/saif-ha",
              label: "GitHub",
              icon: <FaGithub size={18} />,
            },
            {
              href: "https://www.linkedin.com/in/harbaoui-saifeddine29/",
              label: "LinkedIn",
              icon: <FaLinkedinIn size={18} />,
            },
            {
              href: "mailto:harbaoui-saif29@outlook.com",
              label: "Email",
              icon: <Mail size={18} />,
            },
          ].map(({ href, label, icon }) => (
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
        </div>
      </div>
    </footer>
  );
}
