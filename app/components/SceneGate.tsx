"use client";
import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { groups, type Locale } from "../../content/site";
import { topologyPositions } from "../../content/topology";
import {
  Radar,
  ScanLine,
  Cloud,
  Network,
  Code2,
  ShieldCheck,
} from "lucide-react";
const groupIcons = [Radar, ScanLine, Cloud, Network, Code2];
const Scene = dynamic(() => import("./GlobeScene"), {
  ssr: false,
  loading: () => null,
});
export function StaticGlobe() {
  return (
    <svg
      className="static-globe"
      viewBox="0 0 600 500"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ocean">
          <stop stopColor="#163b48" />
          <stop offset="1" stopColor="#0b151c" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="250" r="190" fill="url(#ocean)" stroke="#376071" />
      <g stroke="#2b515f" strokeWidth="1">
        {[45, 95, 145, 190].map((r) => (
          <ellipse key={r} cx="300" cy="250" rx={r} ry="190" />
        ))}
        {[-120, -60, 0, 60, 120].map((y) => (
          <ellipse
            key={y}
            cx="300"
            cy={250 + y}
            rx={Math.sqrt(190 * 190 - y * y)}
            ry="25"
          />
        ))}
      </g>
      <g stroke="#69d9ed" strokeWidth="1.5">
        <path d="M154 200 Q240 70 345 165M380 370Q470 180 345 165M470 250Q430 100 345 165M220 335Q220 180 345 165" />
      </g>
      <circle cx="345" cy="165" r="7" fill="#a0ecf8" />
      <circle cx="345" cy="165" r="17" stroke="#69d9ed" />
      <text x="370" y="158" fill="#c1f4fc" fontSize="16">
        Tunis
      </text>
      <g fill="#69d9ed">
        {[
          [154, 200],
          [380, 370],
          [470, 250],
          [220, 335],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" />
        ))}
      </g>
    </svg>
  );
}
class Boundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export default function SceneGate({
  mode = "globe",
  lang = "en",
  onSelect,
}: {
  mode?: "globe" | "topology" | "shield";
  lang?: Locale;
  onSelect?: (skill: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [lost, setLost] = useState(false);
  const [painted, setPainted] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const showCanvas =
    ready && visible && tabVisible && !lost && mode === "globe";
  const markReady = useCallback(() => setPainted(true), []);
  const markLost = useCallback(() => {
    setLost(true);
    setPainted(false);
  }, []);
  useEffect(() => {
    const change = () => {
      setTabVisible(document.visibilityState === "visible");
      if (document.visibilityState !== "visible") setPainted(false);
    };
    change();
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  useEffect(() => {
    if (mode !== "globe") return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const small = matchMedia("(max-width: 767px)");
    let timer: ReturnType<typeof setTimeout>;
    const check = () => {
      clearTimeout(timer);
      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      if (
        motion.matches ||
        small.matches ||
        nav.connection?.saveData ||
        (nav.deviceMemory !== undefined && nav.deviceMemory < 4) ||
        navigator.hardwareConcurrency < 4 ||
        new URLSearchParams(location.search).has("fallback")
      ) {
        setReady(false);
        setPainted(false);
        return;
      }
      timer = setTimeout(() => {
        const c = document.createElement("canvas");
        const gl = c.getContext("webgl2", {
          failIfMajorPerformanceCaveat: true,
        });
        setReady(Boolean(gl));
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      }, 1200);
    };
    check();
    motion.addEventListener("change", check);
    small.addEventListener("change", check);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (!entry.isIntersecting) setPainted(false);
      },
      { threshold: 0.05 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", check);
      small.removeEventListener("change", check);
    };
  }, [mode]);
  const fallback =
    mode === "globe" ? (
      <StaticGlobe />
    ) : mode === "shield" ? (
      <span className="shield-static" aria-hidden="true">
        ◇
      </span>
    ) : (
      <svg
        className="topology-lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {topologyPositions.map(([x, y], i) => (
          <path key={i} d={`M50 50 L${x} ${y}`} />
        ))}
      </svg>
    );
  return (
    <div
      ref={ref}
      className={`scene scene-${mode}`}
      aria-hidden={mode === "topology" ? undefined : true}
      data-renderer={showCanvas && painted ? "webgl" : "fallback"}
    >
      <div className="scene-visual" aria-hidden="true">
        <div
          className={`scene-poster ${showCanvas && painted ? "scene-poster-hidden" : ""}`}
        >
          {fallback}
        </div>
        {showCanvas && (
          <div
            className={`scene-canvas ${painted ? "scene-canvas-ready" : ""}`}
          >
            <Boundary fallback={fallback}>
              <Scene onReady={markReady} onLost={markLost} />
            </Boundary>
          </div>
        )}
      </div>
      {mode === "topology" && (
        <>
          <div className="topology-core" aria-hidden="true">
            <ShieldCheck size={32} />
            <span>
              {lang === "ar"
                ? "الأمان"
                : lang === "fr"
                  ? "Sécurité"
                  : "Security"}
            </span>
          </div>
          <div className="topology-cards">
            {groups.map((group, i) => {
              const Icon = groupIcons[i];
              return (
                <div
                  className="topology-card"
                  key={group.name.en}
                  style={{
                    left: `${topologyPositions[i][0]}%`,
                    top: `${topologyPositions[i][1]}%`,
                  }}
                >
                  <h3>
                    <span className="topology-icon">
                      <Icon size={22} />
                    </span>
                    {group.name[lang]}
                  </h3>
                  <div>
                    {group.skills.slice(0, 3).map((skill) => (
                      <button key={skill} onClick={() => onSelect?.(skill)}>
                        {skill}
                      </button>
                    ))}
                  </div>
                  <a href={`#skill-group-${i}`}>
                    {lang === "ar"
                      ? `شوف المهارات الكل (${group.skills.length})`
                      : lang === "fr"
                        ? `Voir les ${group.skills.length} compétences`
                        : `View all ${group.skills.length} skills`}{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
