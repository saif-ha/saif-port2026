"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "../../content/site";
const Scene = dynamic(() => import("./WorldScene"), {
  ssr: false,
  loading: () => <StaticGlobe />,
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
  useEffect(() => {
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
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", check);
      small.removeEventListener("change", check);
    };
  }, []);
  const fallback =
    mode === "globe" ? (
      <StaticGlobe />
    ) : mode === "shield" ? (
      <span className="shield-static" aria-hidden="true">
        ◇
      </span>
    ) : (
      <div className="topology-static" aria-hidden="true">
        SOC ── Cloud ── DevSecOps
        <br />
        │&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;│
        <br />
        Systems ── Development
      </div>
    );
  return (
    <div
      ref={ref}
      className={`scene scene-${mode}`}
      aria-hidden="true"
      data-renderer={ready && !lost ? "webgl" : "fallback"}
    >
      <Boundary fallback={fallback}>
        {ready && !lost ? (
          <Scene
            mode={mode}
            visible={visible}
            lang={lang}
            onSelect={onSelect}
            onLost={() => setLost(true)}
          />
        ) : (
          fallback
        )}
      </Boundary>
    </div>
  );
}
