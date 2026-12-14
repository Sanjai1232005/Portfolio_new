// Hand-placed landmarks that suggest a face mesh.
const points = [
  [100, 34], [74, 42], [126, 42], [60, 66], [140, 66], [58, 96], [142, 96], [68, 126], [132, 126],
  [84, 146], [116, 146], [100, 154], [80, 76], [92, 76], [108, 76], [120, 76], [100, 92], [100, 108],
  [90, 112], [110, 112], [86, 128], [100, 124], [114, 128], [100, 134], [100, 58], [76, 102], [124, 102],
];

// Join each landmark to its three nearest neighbours.
const edges = points.flatMap(([x, y], i) =>
  points
    .map(([x2, y2], j) => [Math.hypot(x - x2, y - y2), j])
    .sort((a, b) => a[0] - b[0])
    .slice(1, 4)
    .map(([, j]) => [i, j]),
);

const Frame = ({ label, children }) => (
  <div className="overflow-hidden rounded-md border border-line bg-bg">
    <p className="border-b border-line px-3 py-2 font-mono text-[0.625rem] text-faint">{label}</p>
    {children}
  </div>
);

export default function ProctorView() {
  return (
    <div
      role="img"
      aria-label="Illustration of dual-camera proctoring: one view traces a face mesh and gaze direction, the other draws detection boxes around a person and a flagged object in the room."
      className="grid grid-cols-2 gap-3 select-none"
    >
      <Frame label="CAM A · face + gaze">
        <svg viewBox="0 0 200 190" className="dotgrid block h-auto w-full" aria-hidden="true">
          <g stroke="rgb(236 232 224 / 0.2)" strokeWidth="0.6">
            {edges.map(([a, b], i) => (
              <line key={i} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]} />
            ))}
          </g>
          {points.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#edebe6" />
          ))}
          <g stroke="#f0a868" strokeWidth="1.2" fill="none">
            <path d="M86 76 L132 68 M114 76 L160 68" className="flow" />
            <circle cx="86" cy="76" r="5" />
            <circle cx="114" cy="76" r="5" />
          </g>
          <line x1="40" y1="20" x2="160" y2="20" stroke="#f0a868" strokeOpacity="0.5" className="scan" />
        </svg>
      </Frame>
      <Frame label="CAM B · room">
        <svg viewBox="0 0 200 190" className="dotgrid block h-auto w-full" aria-hidden="true">
          <g fill="none" stroke="rgb(236 232 224 / 0.35)">
            <circle cx="78" cy="68" r="18" />
            <path d="M44 150 C44 112 56 94 78 94 S112 112 112 150" />
            <path d="M16 150 H184 M30 150 V180 M170 150 V180" />
            <path d="M126 150 V116 H168 V150" />
            <rect x="136" y="82" width="14" height="24" rx="2" />
          </g>
          <g fill="none" stroke="rgb(236 232 224 / 0.7)">
            <rect x="38" y="42" width="80" height="110" strokeDasharray="3 3" />
          </g>
          <rect x="130" y="76" width="26" height="36" fill="rgb(240 168 104 / 0.1)" stroke="#f0a868" />
          <g className="font-mono" fontSize="9">
            <text x="38" y="36" fill="#a5a29b">person</text>
            <text x="130" y="70" fill="#f0a868">object · flag</text>
          </g>
        </svg>
      </Frame>
    </div>
  );
}
