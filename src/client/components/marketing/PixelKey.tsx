const cells: [number, number][] = [];
for (let x = 0; x < 23; x++)
  for (let y = 0; y < 11; y++) {
    const d = Math.hypot(x - 5, y - 5);
    const bow = d > 2.2 && d <= 5.4;
    const shaft = x >= 10 && y >= 4 && y <= 6;
    const teeth = [17, 18, 21, 22].includes(x) && (y === 7 || y === 8);
    if (bow || shaft || teeth) cells.push([x, y]);
  }

const devices = [{ x: 70, name: "Laptop" }, { x: 200, name: "Phone" }, { x: 330, name: "Server" }];

export function PixelKey() {
  return (
    <svg className="key" viewBox="0 0 400 456" role="img" aria-label="A Dozork key verifies a laptop, a phone and a server">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} className="p" style={{ animationDelay: `${x * 0.07}s` }}
          x={16 + x * 16} y={20 + y * 16} width="13" height="13" rx="2" fill="#fff" />
      ))}
      {devices.map(({ x, name }) => {
        const path = `M200 196V240C200 280 ${x} 260 ${x} 320`;
        return (
          <g key={name}>
            <path d={path} fill="none" stroke="#fff" opacity=".5" />
            <path className="q" d={path} pathLength={100} fill="none" stroke="#1A0B02" strokeWidth="5" />
            <rect x={x - 52} y="320" width="104" height="96" rx="10" fill="#1A0B02" />
            <text x={x} y="372" textAnchor="middle" fill="#fff" fontSize="16">{name}</text>
            <g className="ok">
              <circle cx={x + 42} cy="326" r="13" fill="#fff" />
              <path d={`M${x + 36} 326l4 4 8-8`} fill="none" stroke="#1A0B02" strokeWidth="2.5" />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
