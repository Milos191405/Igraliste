export function WaveBottom({ fill = "#FFFFFF", className = "" }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 md:h-14 block"
      >
        <path
          d="M0,24 C320,76 680,68 1020,30 C1200,10 1340,14 1440,24 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function WaveTop({ fill = "#F4EBE5", bg = "#FFFFFF", className = "" }) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${className}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-12 md:h-14 block"
      >
        <path
          d="M0,38 C360,-4 760,68 1140,26 C1280,10 1380,16 1440,24 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
