export default function Architecture({ steps }: { steps: string[] }) {
  return (
    <div className="architecture" role="img" aria-label={steps.join(" → ")}>
      <svg viewBox="0 0 480 110" aria-hidden="true">
        <path d="M40 54H440" className="flow-line" />
        {steps.map((step, i) => {
          const x = 40 + (i * 400) / Math.max(steps.length - 1, 1);
          return (
            <g key={step}>
              <circle cx={x} cy="54" r="9" />
              <circle
                className="flow-pulse"
                cx={x}
                cy="54"
                r="16"
                style={{ animationDelay: `${i * 0.4}s` }}
              />
            </g>
          );
        })}
        <circle r="3" className="flow-dot">
          <animateMotion dur="5s" repeatCount="indefinite" path="M40 54H440" />
        </circle>
      </svg>
      <div className="flow-labels">
        {steps.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </div>
  );
}
