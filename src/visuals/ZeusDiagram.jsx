const Node = ({ x, y, w = 132, title, sub, accent, step }) => (
  <g className="stage" style={{ '--i': step }} transform={`translate(${x} ${y})`}>
    <rect width={w} height="48" rx="5" fill="#151518" stroke={accent ? '#f0a868' : 'rgb(236 232 224 / 0.2)'} />
    <text x={w / 2} y="21" textAnchor="middle" fill="#edebe6" fontSize="12.5">
      {title}
    </text>
    <text x={w / 2} y="36" textAnchor="middle" fill="#8d8a83" fontSize="9.5" className="font-mono">
      {sub}
    </text>
  </g>
);

const Wire = ({ d, live }) => (
  <path d={d} fill="none" stroke={live ? '#f0a868' : 'rgb(236 232 224 / 0.22)'} className={live ? 'flow' : undefined} />
);

const lanes = [
  ['Indexing', [['Documents', '10,000+ internal'], ['Embeddings', 'OpenAI'], ['Vector index', 'Elasticsearch']]],
  [
    'Answering',
    [['Question', 'from a user'], ['Embed query', 'OpenAI'], ['Retrieve', 'vector search'], ['Orchestrate', 'Pydantic AI'], ['Generate', 'Claude · Gemini · GPT']],
  ],
];

/** Phone layout: the same flow as a readable list instead of a scaled-down drawing. */
const Stacked = () => (
  <div className="space-y-6 sm:hidden">
    {lanes.map(([lane, steps]) => (
      <div key={lane}>
        <p className="eyebrow">{lane}</p>
        <ol className="mt-3">
          {steps.map(([title, sub], i) => (
            <li key={title} className="stage" style={{ '--i': i }}>
              {i > 0 && <span aria-hidden="true" className="ml-5 block h-3 w-px bg-accent/60" />}
              <span className="flex items-center justify-between gap-3 rounded-[5px] border border-line-strong bg-raised px-3 py-2.5">
                <span className="text-sm">{title}</span>
                <span className="text-right font-mono text-[0.6875rem] text-faint">{sub}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    ))}
  </div>
);

/** Two lanes: documents are indexed ahead of time, questions are answered at request time. */
export default function ZeusDiagram() {
  return (
    <>
    <Stacked />
    <svg
      viewBox="0 0 520 380"
      className="hidden h-auto w-full sm:block"
      role="img"
      aria-label="Architecture schematic: internal documents are embedded and indexed in Elasticsearch. A question is embedded, searched against that index, and Pydantic AI passes the retrieved context to Claude, Gemini or GPT."
    >
      <text x="20" y="22" fill="#8d8a83" fontSize="9.5" letterSpacing="1.6" className="font-mono">
        INDEXING
      </text>
      {/* stacked documents */}
      <g stroke="rgb(236 232 224 / 0.2)" fill="#151518">
        <rect x="32" y="36" width="112" height="48" rx="5" />
        <rect x="26" y="42" width="112" height="48" rx="5" />
      </g>
      <Node x={20} y={48} w={112} title="Documents" sub="10,000+ internal" step={0} />
      <Node x={194} y={48} title="Embeddings" sub="OpenAI" step={1} />
      <Node x={380} y={48} w={120} title="Vector index" sub="Elasticsearch" accent step={2} />
      <Wire d="M144 72 H194" />
      <Wire d="M326 72 H380" />

      <line x1="20" y1="136" x2="500" y2="136" stroke="rgb(236 232 224 / 0.1)" strokeDasharray="2 4" />
      <text x="20" y="164" fill="#8d8a83" fontSize="9.5" letterSpacing="1.6" className="font-mono">
        ANSWERING
      </text>

      <Node x={20} y={182} w={112} title="Question" sub="from a user" step={3} />
      <Node x={194} y={182} title="Embed query" sub="OpenAI" step={4} />
      <Node x={380} y={182} w={120} title="Retrieve" sub="vector search" step={5} />
      <Wire d="M132 206 H194" live />
      <Wire d="M326 206 H380" live />
      <Wire d="M440 96 V182" live />

      <Node x={194} y={262} title="Orchestrate" sub="Pydantic AI" accent step={6} />
      <Wire d="M440 230 V286 H326" live />

      <Wire d="M260 310 V332" live />
      <Wire d="M144 332 H376" />
      <Wire d="M144 332 V340" />
      <Wire d="M260 332 V340" />
      <Wire d="M376 332 V340" />
      {['Claude', 'Gemini', 'GPT'].map((m, i) => (
        <g key={m} className="stage" style={{ '--i': 7 + i }} transform={`translate(${94 + i * 116} 340)`}>
          <rect width="100" height="30" rx="5" fill="#151518" stroke="rgb(236 232 224 / 0.2)" />
          <text x="50" y="19.5" textAnchor="middle" fill="#edebe6" fontSize="11" className="font-mono">
            {m}
          </text>
        </g>
      ))}
      <circle className="packet" r="3.5" fill="#f0a868">
        <animateMotion dur="4.5s" repeatCount="indefinite" path="M132 206 H440 V286 H260 V340" />
      </circle>
    </svg>
    </>
  );
}
