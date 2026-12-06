export default function Architecture({ steps }: { steps: string[] }) {
  const points = steps.map((_, i) => [
    44 + (i * 392) / Math.max(steps.length - 1, 1),
    i % 2 === 0 ? 100 : 54,
  ]);
  const path = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");
  return (
    <div className="architecture" role="img" aria-label={steps.join(" → ")}>
      <div className="diagram-grid" aria-hidden="true" />
      <svg viewBox="0 0 480 170" aria-hidden="true">
        <path d={path} className="flow-line" fill="none" />
        {steps.map((step, i) => {
          const [x, y] = points[i];
          return (
            <g key={step}>
              <rect
                className="flow-node"
                x={x - 23}
                y={y - 23}
                width="46"
                height="46"
                rx="12"
              />
              <path
                className="flow-glyph"
                d={`M${x - 8} ${y - 5}h16M${x - 8} ${y}h12M${x - 8} ${y + 5}h16`}
              />
              <circle cx={x + 17} cy={y - 17} r="3" />
              <text
                x={x}
                y={y + 43}
                textAnchor="middle"
                fill="var(--muted)"
                fontSize="12"
              >
                {step}
              </text>
            </g>
          );
        })}
        <circle r="4" className="flow-dot">
          <animateMotion dur="5s" repeatCount="indefinite" path={path} />
        </circle>
      </svg>
    </div>
  );
}
