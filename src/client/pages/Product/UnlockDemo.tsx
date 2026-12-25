const features = ["Editor", "Export", "Sync"];
const bits = [1, 1, 0, 1, 1, 1, 0, 1];

export function UnlockDemo() {
  return (
    <svg className="unlock" viewBox="0 0 400 414" role="img"
      aria-label="A license unlocks app features, then is revoked and they lock again">
      <rect x="20" y="20" width="360" height="230" fill="#1A0B02" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={34 + i * 18} y="34" width="11" height="11" fill={i ? "#6B5647" : "#FF701F"} />
      ))}
      {features.map((name, n) => {
        const x = 38 + n * 112;
        return (
          <g key={name}>
            <rect x={x} y="66" width="100" height="130" fill="none" stroke="#fff" strokeDasharray="4 4" />
            {Array.from({ length: 56 }, (_, i) => {
              const r = Math.floor(i / 7), c = i % 7;
              return (
                <rect key={i} className="f" x={x + 8 + c * 12} y={74 + r * 14} width="11" height="13"
                  fill="#FF701F" style={{ animationDelay: `${n * 0.6 + (7 - r) * 0.07 + c * 0.02}s` }} />
              );
            })}
            <text x={x + 50} y="218" fill="#fff" fontSize="15">{name}</text>
          </g>
        );
      })}
      <text x="200" y="240" fill="#BBA999" fontSize="12">Sample app</text>
      <path d="M200 312V250" stroke="#1A0B02" strokeWidth="3" strokeDasharray="4 6" />
      <g className="card">
        <rect x="140" y="312" width="120" height="56" fill="#fff" stroke="#1A0B02" strokeWidth="3" />
        {bits.map((on, i) => on ? <rect key={i} x={152 + i * 12} y="326" width="9" height="9" fill="#1A0B02" /> : null)}
        <text x="200" y="356" fill="#1A0B02" fontSize="14">dz_123456</text>
      </g>
      <text className="ok" x="200" y="402">License verified</text>
      <text className="off" x="200" y="402">License revoked</text>
    </svg>
  );
}
