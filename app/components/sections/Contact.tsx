"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { AnimatedSection } from "../ui/AnimatedSection";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Globe,
} from "lucide-react";

const contactLinks = [
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: "harbaoui-saif29@outlook.com",
    href: "mailto:harbaoui-saif29@outlook.com",
    color: "#60a5fa",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    icon: <FaGithub size={18} />,
    label: "GitHub",
    value: "github.com/saif-ha",
    href: "https://github.com/saif-ha",
    color: "#e2e8f0",
    bg: "rgba(226,232,240,0.08)",
    border: "rgba(226,232,240,0.12)",
  },
  {
    icon: <FaLinkedinIn size={18} />,
    label: "LinkedIn",
    value: "harbaoui-saifeddine29",
    href: "https://www.linkedin.com/in/harbaoui-saifeddine29/",
    color: "#60a5fa",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    icon: <Phone size={18} />,
    label: "Phone",
    value: "+216 90 223 426",
    href: "tel:+21690223426",
    color: "#34d399",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.2)",
  },
];

const languages = [
  { name: "Arabic",  level: "Native",       color: "#fbbf24" },
  { name: "French",  level: "Professional",  color: "#60a5fa" },
  { name: "English", level: "Professional",  color: "#34d399" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mailto fallback — opens email client with pre-filled content
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:harbaoui-saif29@outlook.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <section
      id="contact"
      className="section"
      style={{ background: "rgba(5,12,26,0.5)" }}
      aria-label="Contact section"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          subtitle="Available for remote roles, freelance projects, and international opportunities."
        />

        {/* Open to remote banner */}
        <AnimatedSection delay={0.05} className="mb-10">
          <div
            className="flex items-center gap-3 px-5 py-3.5 rounded-xl w-fit"
            style={{
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.2)",
            }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: "#10b981" }} />
            <span className="text-sm font-medium" style={{ color: "#34d399" }}>
              Open to remote and international opportunities
            </span>
            <Globe size={16} style={{ color: "#34d399" }} />
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Contact info */}
          <div className="space-y-4">
            {/* Contact links */}
            {contactLinks.map((link, i) => (
              <AnimatedSection key={link.label} delay={i * 0.08 + 0.1} direction="left">
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto") || link.href.startsWith("tel") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-xl transition-all duration-200"
                  style={{
                    background: "rgba(13,21,38,0.7)",
                    border: "1px solid var(--color-border)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = link.border;
                    e.currentTarget.style.background = link.bg;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.background = "rgba(13,21,38,0.7)";
                  }}
                  aria-label={`${link.label}: ${link.value}`}
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0"
                    style={{ background: link.bg, color: link.color }}
                  >
                    {link.icon}
                  </div>
                  <div>
                    <p
                      className="font-mono text-xs tracking-wider uppercase mb-0.5"
                      style={{ color: "var(--color-text-dim)" }}
                    >
                      {link.label}
                    </p>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "var(--color-text-secondary)" }}
                    >
                      {link.value}
                    </p>
                  </div>
                </a>
              </AnimatedSection>
            ))}

            {/* Location */}
            <AnimatedSection delay={0.45} direction="left">
              <div
                className="flex items-center gap-4 p-4 rounded-xl"
                style={{
                  background: "rgba(13,21,38,0.7)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-lg"
                  style={{ background: "rgba(245,158,11,0.1)", color: "#fbbf24" }}
                >
                  <MapPin size={18} />
                </div>
                <div>
                  <p
                    className="font-mono text-xs tracking-wider uppercase mb-0.5"
                    style={{ color: "var(--color-text-dim)" }}
                  >
                    Location
                  </p>
                  <p
                    className="text-sm font-medium"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    Tunisia · CET/CEST (UTC+1)
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Languages */}
            <AnimatedSection delay={0.5} direction="left">
              <div
                className="p-4 rounded-xl"
                style={{
                  background: "rgba(13,21,38,0.7)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <p
                  className="font-mono text-xs tracking-wider uppercase mb-3"
                  style={{ color: "var(--color-text-dim)" }}
                >
                  Languages Spoken
                </p>
                <div className="flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        background: `${lang.color}15`,
                        border: `1px solid ${lang.color}30`,
                        color: lang.color,
                      }}
                    >
                      {lang.name}
                      <span style={{ opacity: 0.6, fontSize: "10px" }}>
                        {lang.level}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right — Contact form */}
          <AnimatedSection delay={0.2} direction="right">
            <motion.div
              className="rounded-2xl p-6"
              style={{
                background: "rgba(13,21,38,0.8)",
                border: "1px solid var(--color-border)",
              }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12 gap-4 text-center">
                  <CheckCircle2 size={48} style={{ color: "#34d399" }} />
                  <h3 className="text-lg font-bold" style={{ color: "var(--color-text-primary)" }}>
                    Message sent!
                  </h3>
                  <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                    Your email client should have opened. I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                    className="mt-2 text-sm font-medium transition-colors"
                    style={{ color: "var(--color-accent-light)" }}
                  >
                    Send another →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <h3 className="text-lg font-bold mb-5" style={{ color: "var(--color-text-primary)" }}>
                    Send a message
                  </h3>

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs tracking-wider uppercase mb-2"
                      style={{ color: "var(--color-text-dim)" }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200"
                      style={{
                        background: "rgba(5,12,26,0.8)",
                        border: "1px solid var(--color-border)",
                        color: "var(--color-text-primary)",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs tracking-wider uppercase mb-2"
                      style={{ color: "var(--color-text-dim)" }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200"
                      style={{
                        background: "rgba(5,12,26,0.8)",
                        border: "1px solid var(--color-border)",
                        color: "var(--color-text-primary)",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs tracking-wider uppercase mb-2"
                      style={{ color: "var(--color-text-dim)" }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200 resize-none"
                      style={{
                        background: "rgba(5,12,26,0.8)",
                        border: "1px solid var(--color-border)",
                        color: "var(--color-text-primary)",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
                    style={{
                      background: "var(--color-accent)",
                      color: "#fff",
                      opacity: loading ? 0.7 : 1,
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.currentTarget.style.background = "var(--color-accent-dark)";
                        e.currentTarget.style.boxShadow = "0 0 30px rgba(59,130,246,0.35)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--color-accent)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                    id="contact-submit"
                  >
                    <Send size={15} />
                    {loading ? "Opening mail client..." : "Send Message"}
                  </button>

                  <p
                    className="text-center font-mono text-xs"
                    style={{ color: "var(--color-text-dim)" }}
                  >
                    Opens your email client · No data stored
                  </p>
                </form>
              )}
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
