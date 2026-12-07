"use client";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  SunMoon,
  Terminal,
  ArrowDown,
  ShieldCheck,
  Code2,
  Mail,
  X,
  Radar,
  Cloud,
  Fingerprint,
} from "lucide-react";
import { copy, email, groups, timeline, type Locale } from "../../content/site";
import { projects } from "../../content/projects";
import SceneGate from "./SceneGate";
import Architecture from "./Architecture";
import Language from "./Language";
import ChallengeSuccess from "./ChallengeSuccess";

export default function Portfolio({ lang }: { lang: Locale }) {
  const router = useRouter();
  const c = copy[lang];
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("");
  const [skill, setSkill] = useState("");
  const [category, setCategory] = useState("all");
  const [terminal, setTerminal] = useState(false);
  const [output, setOutput] = useState(
    "help · whoami · projects · skills · certs · contact · resume · theme · lang fr|en|ar · matrix · hack",
  );
  const [effect, setEffect] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );
  const [solved, setSolved] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [attempt, setAttempt] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  function theme() {
    const next =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark")
        document.documentElement.dataset.theme = saved;
    } catch {}
  }, []);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        ((e.ctrlKey || e.metaKey) && e.key === "k") ||
        (e.key === "~" &&
          !(
            e.target instanceof HTMLInputElement ||
            e.target instanceof HTMLTextAreaElement
          ))
      ) {
        e.preventDefault();
        setTerminal((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    if (terminal) {
      opener.current = document.activeElement as HTMLElement;
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
      opener.current?.focus();
    }
  }, [terminal]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -60% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => {
      const el = document.getElementById("soc");
      if (
        document.visibilityState === "visible" &&
        el &&
        el.getBoundingClientRect().top < innerHeight &&
        el.getBoundingClientRect().bottom > 0
      )
        setTick((t) => (t + 1) % 10000);
    }, 3500);
    return () => clearInterval(id);
  }, [paused, reduced]);
  function selectSkill(value: string) {
    setSkill(value);
    setCategory("all");
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
  }
  function command(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const cmd = String(new FormData(form).get("command") || "")
      .trim()
      .toLowerCase();
    form.reset();
    const map: Record<string, string> = {
      projects: "projects",
      skills: "skills",
      certs: "credentials",
      contact: "contact",
    };
    if (cmd === "help")
      setOutput(
        "help · whoami · projects · skills · certs · contact · resume · theme · lang fr|en|ar · matrix · hack",
      );
    else if (cmd === "whoami")
      setOutput(`Saif Eddine Harbaoui — ${c.headline}`);
    else if (map[cmd]) {
      setTerminal(false);
      document.getElementById(map[cmd])?.scrollIntoView();
    } else if (cmd === "resume") {
      const anchor = document.createElement("a");
      anchor.href = "/cv.pdf";
      anchor.download = "CV_Saif_Harbaoui_PFE2027.pdf";
      anchor.click();
    } else if (cmd === "theme") {
      theme();
      setOutput("✓");
    } else if (cmd === "lang fr" || cmd === "lang en" || cmd === "lang ar")
      router.push(cmd === "lang ar" ? "/ar" : cmd === "lang fr" ? "/fr" : "/");
    else if (cmd === "matrix" || cmd === "hack") {
      setOutput(
        lang === "ar"
          ? "محاكاة محليّة. ما اتّصلنا بحتّى نظام."
          : lang === "fr"
            ? "Simulation locale. Aucun système contacté."
            : "Local simulation. No systems contacted.",
      );
      setEffect(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setEffect(false), 1800);
    } else setOutput(c.commandError);
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!response.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("failed");
    }
  }
  function tilt(e: PointerEvent<HTMLElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `perspective(1100px) rotateX(${-(e.clientY - rect.top - rect.height / 2) / 110}deg) rotateY(${(e.clientX - rect.left - rect.width / 2) / 110}deg)`;
  }
  const filtered = projects.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!skill || p.tech.includes(skill)),
  );
  const counts = [2 + (tick % 3), 4 + (tick % 2), 3, 1];
  const total = counts.reduce((a, b) => a + b, 0);
  const events =
    lang === "ar"
      ? [
          "رصدنا مسح للشبكة",
          "فشلت مصادقة SSH",
          "طلب HTTP مشبوه",
          "رصدنا حدث ICMP",
        ]
      : lang === "fr"
        ? [
            "Scan réseau détecté",
            "Échec d'authentification SSH",
            "Requête HTTP signalée",
            "Événement ICMP observé",
          ]
        : [
            "Network scan detected",
            "SSH authentication failure",
            "HTTP request flagged",
            "ICMP event observed",
          ];
  return (
    <>
      <Language lang={lang} />
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollYProgress }}
      />
      <header className="header">
        <Link href={lang === "en" ? "/" : `/${lang}`} className="brand">
          <span className="brand-mark">s/h</span>
          <span>
            Saif Harbaoui
            <span className="brand-sub">
              {lang === "ar"
                ? "التطوير والأمن السيبراني"
                : lang === "fr"
                  ? "Développement & sécurité"
                  : "Development & security"}
            </span>
          </span>
        </Link>
        <nav
          aria-label={
            lang === "ar"
              ? "القائمة الرئيسية"
              : lang === "fr"
                ? "Navigation principale"
                : "Main navigation"
          }
        >
          {["projects", "skills", "credentials", "contact"].map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              {c.nav[i]}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <div
            className="language-switcher"
            aria-label={
              lang === "ar"
                ? "اختار اللغة"
                : lang === "fr"
                  ? "Choisir la langue"
                  : "Choose language"
            }
          >
            {(
              [
                ["en", "EN", "English"],
                ["fr", "FR", "Français"],
                ["ar", "تونسي", "العربية التونسية"],
              ] as const
            ).map(([locale, label, name]) => (
              <Link
                key={locale}
                className="language"
                href={locale === "en" ? "/" : `/${locale}`}
                hrefLang={locale === "ar" ? "ar-TN" : locale}
                lang={locale === "ar" ? "ar-TN" : locale}
                aria-label={`${label} — ${name}`}
                aria-current={lang === locale ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </div>
          <button className="icon-button" onClick={theme} aria-label={c.theme}>
            <SunMoon size={18} />
          </button>
          <a
            className="cv-button"
            href="/cv.pdf"
            download="CV_Saif_Harbaoui_PFE2027.pdf"
          >
            <Download size={15} />
            <span>{c.cv}</span>
          </a>
        </div>
      </header>
      <main id="main">
        <section className="hero wrap" id="home">
          <div className="hero-copy">
            <p className="availability">
              <span />
              {c.available}
            </p>
            <p className="hero-name">
              Saif Eddine
              <br />
              <span>Harbaoui</span>
              <span className="name-period">.</span>
            </p>
            <h1>{c.headline}</h1>
            <p className="hero-subtitle">{c.subtitle}</p>
            <p className="hero-intro">{c.intro}</p>
            <div className="actions">
              <a className="button primary" href="#projects">
                {c.work}
                <ArrowDown size={17} />
              </a>
              <a className="button" href="#contact">
                {c.contact}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="visual-header">
              <span>
                <span className="status-dot" />
                Tunis / 36.8065° N
              </span>
              <span>SSIR / TEK-UP</span>
            </div>
            <SceneGate />
            <div className="hero-capability capability-detection">
              <Radar size={20} />
              <span>
                {lang === "ar"
                  ? "كشف التهديدات"
                  : lang === "fr"
                    ? "Détection"
                    : "Detection"}
                <small>SOC / Blue Team</small>
              </span>
            </div>
            <div className="hero-capability capability-cloud">
              <Cloud size={20} />
              <span>
                {lang === "ar"
                  ? "أمان الكلاود"
                  : lang === "fr"
                    ? "Sécurité cloud"
                    : "Cloud security"}
                <small>AWS / DevSecOps</small>
              </span>
            </div>
            <div className="hero-identity">
              <Image src="/profile.png" alt="" width={52} height={60} />
              <div>
                <span>Saif Eddine Harbaoui</span>
                <small>{c.badge}</small>
              </div>
              <Fingerprint size={26} />
            </div>
            <div className="visual-footer">
              <span>{c.globe}</span>
              <ShieldCheck size={18} />
            </div>
          </div>
          <div className="hero-foot">
            <span>{c.tunis}</span>
            <span>SSIR · TEK-UP University</span>
            <button
              className="terminal-trigger"
              onClick={() => setTerminal(true)}
            >
              <Terminal size={14} />
              {c.terminal}
              <kbd>Ctrl K</kbd>
            </button>
          </div>
        </section>
        <section id="projects" className="section wrap">
          <div className="section-heading">
            <p className="section-label">{c.nav[0]}</p>
            <h2>{c.projects}</h2>
            <p>{c.projectIntro}</p>
          </div>
          <div className="filters">
            {[
              ["all", c.all],
              ["security", c.security],
              ["development", c.development],
            ].map(([value, label]) => (
              <button
                key={value}
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
              >
                {label}
              </button>
            ))}
            {skill && (
              <button className="skill-filter" onClick={() => setSkill("")}>
                {skill}
                <X size={14} />
                <span className="sr-only">{c.clear}</span>
              </button>
            )}
          </div>
          <div className="projects-grid">
            {filtered.map((p, i) => (
              <article
                className={`project project-${p.category} ${i === 0 && category !== "development" ? "featured" : ""}`}
                data-project={p.slug}
                key={p.slug}
                onPointerMove={tilt}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
              >
                <div className="project-top">
                  <span>
                    {p.category === "security" ? c.security : c.development}
                  </span>
                  {p.category === "security" ? (
                    <ShieldCheck size={22} />
                  ) : (
                    <Code2 size={22} />
                  )}
                </div>
                <Architecture steps={p.flow} />
                <div className="project-content">
                  <h3>{p.title}</h3>
                  <p>{p.story[lang].summary}</p>
                  <div className="tags">
                    {p.tech.slice(0, 5).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <Link
                    className="project-link"
                    href={`/projects/${p.slug}${lang === "en" ? "" : `?lang=${lang}`}`}
                  >
                    {c.details}
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="empty">
              {c.empty}{" "}
              <button
                onClick={() => {
                  setCategory("all");
                  setSkill("");
                }}
              >
                {c.clear}
              </button>
            </p>
          )}
        </section>
        <section id="about" className="about section wrap">
          <div className="portrait">
            <Image
              src="/profile.png"
              alt="Saif Eddine Harbaoui"
              width={420}
              height={420}
              sizes="(max-width: 767px) 80vw, 320px"
            />
            <span>{c.badge}</span>
          </div>
          <div>
            <p className="section-label">Saif Eddine Harbaoui</p>
            <h2>{c.about}</h2>
            <p className="bio">{c.bio}</p>
          </div>
          <div className="shield-divider">
            <SceneGate mode="shield" />
          </div>
        </section>
        <section id="skills" className="section wrap">
          <div className="section-heading">
            <p className="section-label">{c.nav[1]}</p>
            <h2>{c.skills}</h2>
            <p>{c.skillIntro}</p>
          </div>
          <SceneGate mode="topology" lang={lang} onSelect={selectSkill} />
          <div className="skill-groups">
            {groups.map((g, i) => (
              <div
                className="skill-group"
                id={`skill-group-${i}`}
                key={g.name.en}
              >
                <h3>{g.name[lang]}</h3>
                <div className="skill-buttons">
                  {g.skills.map((s) => (
                    <button
                      key={s}
                      aria-label={`${c.filter}: ${s}`}
                      aria-pressed={skill === s}
                      onClick={() => selectSkill(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section id="soc" className="section soc-section">
          <div className="wrap">
            <div className="soc-header">
              <div>
                <p className="section-label">{c.simulation}</p>
                <h2>{c.soc}</h2>
              </div>
              <button className="button" onClick={() => setPaused((v) => !v)}>
                {paused ? c.resume : c.pause}
              </button>
            </div>
            <div className="soc-grid">
              <div className="event-feed">
                <div className="panel-heading">
                  <span>Mini SOC</span>
                  <span className="status-dot" />
                </div>
                <ol>
                  {Array.from({ length: 4 }, (_, i) => (
                    <li key={i}>
                      <code>LAB-{String(tick + 4 - i).padStart(4, "0")}</code>
                      <span>{events[(tick + i) % 4]}</span>
                      <span className={`severity sev-${i}`}>
                        {[c.high, c.medium, c.low, c.critical][i]}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="soc-charts">
                <h3>{c.severity}</h3>
                <div
                  className="bars"
                  role="img"
                  aria-label={counts
                    .map(
                      (n, i) =>
                        `${[c.low, c.medium, c.high, c.critical][i]}: ${n}`,
                    )
                    .join(", ")}
                >
                  {counts.map((n, i) => (
                    <div key={i}>
                      <span>{[c.low, c.medium, c.high, c.critical][i]}</span>
                      <div>
                        <span style={{ width: `${(n / total) * 100}%` }} />
                      </div>
                      <b>{n}</b>
                    </div>
                  ))}
                </div>
                <h3>{c.tactics}</h3>
                <div className="heatmap">
                  {[
                    "Discovery",
                    "Credential access",
                    "Execution",
                    "Persistence",
                  ].map((t, i) => (
                    <div
                      key={t}
                      style={{
                        background: `rgba(105,217,237,${0.06 + ((tick + i) % 4) * 0.045})`,
                      }}
                    >
                      <span>{t}</span>
                      <b>{(tick + i) % 4}</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="credentials" className="section wrap">
          <div className="section-heading">
            <p className="section-label">{c.nav[2]}</p>
            <h2>{c.credentials}</h2>
          </div>
          <div className="credentials">
            <article>
              <span className="cert-symbol">ICCA</span>
              <div>
                <h3>INE Certified Cloud Associate</h3>
                <p>
                  INE · {c.issued}{" "}
                  {lang === "ar"
                    ? "6 ديسمبر 2026"
                    : lang === "fr"
                      ? "6 décembre 2026"
                      : "December 6, 2026"}
                </p>
                <p>ID 202964595</p>
                <a
                  className="text-link"
                  href="https://certs.ine.com/dfc59046-f3e4-4025-b749-8231226ac7c8"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.verify}
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="text-link"
                  href="/certificates/icca.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.certificate}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
            <article>
              <span className="cert-symbol">ICIP</span>
              <div>
                <h3>Introduction to Critical Infrastructure Protection</h3>
                <p>
                  OPSWAT Academy · {c.issued}{" "}
                  {lang === "ar"
                    ? "18 نوفمبر 2026"
                    : lang === "fr"
                      ? "18 novembre 2026"
                      : "November 18, 2026"}
                </p>
                <p>
                  {c.expires}{" "}
                  {lang === "ar"
                    ? "18 نوفمبر 2027"
                    : lang === "fr"
                      ? "18 novembre 2027"
                      : "November 18, 2027"}
                </p>
                <a
                  className="text-link"
                  href="https://learn.opswatacademy.com/certificate/JA22_4fbzg"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.verify}
                  <ArrowUpRight size={16} />
                </a>
                <a
                  className="text-link"
                  href="/certificates/icip.png"
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.certificate}
                </a>
              </div>
            </article>
          </div>
          <div className="training">
            <h3>{c.training}</h3>
            <p>LinkedIn Learning — Cybersecurity Foundations: GRC</p>
            <p>LinkedIn Learning — Foundations of Ansible (EX294 prep)</p>
          </div>
          <h3 className="timeline-title">{c.experience}</h3>
          <div className="timeline">
            {timeline.map((item) => (
              <article key={item.title}>
                <span>{item.date}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item[lang]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="section contact-section">
          <div className="wrap contact-grid">
            <div>
              <p className="section-label">{c.available}</p>
              <h2>{c.contactTitle}</h2>
              <p>{c.contactBody}</p>
              <div className="contact-links">
                <a href={`mailto:${email}`}>
                  <Mail size={18} />
                  {email}
                </a>
                <a
                  href="https://github.com/saif-ha"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Code2 size={18} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/harbaoui-saifeddine29/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <form onSubmit={submit} className="contact-form">
              <label htmlFor="name">{c.name}</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
              />
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
              <label htmlFor="message">{c.message}</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                minLength={10}
                maxLength={5000}
              />
              <div hidden>
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <button
                className="button primary"
                disabled={status === "sending"}
              >
                {status === "sending" ? c.sending : c.send}
                <ArrowUpRight size={17} />
              </button>
              <p role="status">
                {status === "sent"
                  ? c.sent
                  : status === "failed"
                    ? c.failed
                    : ""}
              </p>
              <a href={`mailto:${email}`}>{c.direct}</a>
            </form>
          </div>
        </section>
        <section className="ctf wrap">
          <details>
            <summary>
              {c.puzzle} <code>SGVsbG8sIFNhaWY=</code>
            </summary>
            <p>{c.puzzleText}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAttempt(true);
                const correct =
                  String(new FormData(e.currentTarget).get("answer")).trim() ===
                  "Hello, Saif";
                setSolved(correct);
                if (correct) setCelebrating(true);
              }}
            >
              <label className="sr-only" htmlFor="answer">
                {c.answer}
              </label>
              <input id="answer" name="answer" autoComplete="off" required />
              <button className="button">{c.solve}</button>
            </form>
            <p role="status">
              {solved ? (
                <a href={`mailto:${email}`}>{c.solved}</a>
              ) : attempt ? (
                c.retry
              ) : (
                ""
              )}
            </p>
          </details>
        </section>
      </main>
      <ChallengeSuccess
        open={celebrating}
        onClose={() => setCelebrating(false)}
        lang={lang}
      />
      <footer className="wrap footer">
        <span>© 2026 Saif Eddine Harbaoui</span>
        <span>{c.footer}</span>
        <a href="/.well-known/security.txt">security.txt</a>
      </footer>
      <dialog
        ref={dialog}
        className={`terminal ${effect ? "matrix" : ""}`}
        onCancel={() => setTerminal(false)}
        aria-labelledby="terminal-title"
      >
        <div>
          <h2 id="terminal-title">{c.terminal}</h2>
          <button
            className="icon-button"
            aria-label={c.close}
            onClick={() => setTerminal(false)}
          >
            <X />
          </button>
        </div>
        <p role="status">{output}</p>
        <form onSubmit={command}>
          <label htmlFor="command">saif@portfolio:~ $</label>
          <input
            id="command"
            name="command"
            aria-label={c.command}
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </dialog>
    </>
  );
}
