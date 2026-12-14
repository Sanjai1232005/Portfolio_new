const line = 'rgb(236 232 224 / 0.22)';
const accent = '#f0a868';

const Node = ({ x, y, w, title, sub, hot, step }) => (
  <g className="stage" style={{ '--i': step }} transform={`translate(${x} ${y})`}>
    <rect width={w} height="48" rx="5" fill="#151518" stroke={hot ? accent : 'rgb(236 232 224 / 0.2)'} />
    <text x={w / 2} y="21" textAnchor="middle" fill="#edebe6" fontSize="13">
      {title}
    </text>
    <text x={w / 2} y="36" textAnchor="middle" fill="#8d8a83" fontSize="10" className="font-mono">
      {sub}
    </text>
  </g>
);

const steps = [
  ['Alert', 'replayed incident'],
  ['Triage', 'context + runbooks'],
  ['Planner', 'plan + budget'],
  ['Investigators', 'metrics · logs · traces'],
  ['Synthesizer', 'ranked causes'],
  ['Verifier', 'checks citations'],
  ['Human approval', 'before any action'],
];

const label =
  'Workflow: an alert goes to triage and a planner, then metrics, logs and traces investigators run in parallel using tools from an MCP server. A synthesizer ranks causes, a verifier checks citations and can send the run back to the planner, and a person approves before any action.';

export default function AgentGraph() {
  return (
    <>
      {/* Narrow screens get the same flow as a list, so the text stays readable. */}
      <ol className="mx-auto max-w-md lg:hidden" aria-label="Workflow">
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

      <svg viewBox="0 0 1080 300" className="hidden h-auto w-full lg:block" role="img" aria-label={label}>
        <g fill="none" stroke={accent} className="flow">
          <path d="M86 134 H120 M236 134 H270" />
          <path d="M386 134 H436 M411 134 V54 H436 M411 134 V214 H436" />
          <path d="M570 54 H595 V134 M570 214 H595 V134 M570 134 H620" />
          <path d="M736 134 H770 M886 134 H930" />
        </g>
        {/* verifier loop back to the planner */}
        <path d="M828 110 V14 H328 V110" fill="none" stroke={line} strokeDasharray="3 4" />
        <path d="M323 102 L328 110 L333 102" fill="none" stroke={line} />
        <text x="700" y="30" textAnchor="middle" fill="#8d8a83" fontSize="10" className="font-mono">
          unsupported claim: re-plan
        </text>

        <circle className="packet" r="3.5" fill={accent}>
          <animateMotion dur="6s" repeatCount="indefinite" path="M86 134 H411 V54 H595 V134 H930" />
        </circle>
        <circle className="packet" r="3.5" fill={accent}>
          <animateMotion dur="6s" repeatCount="indefinite" path="M86 134 H411 V134 H595 V134 H930" />
        </circle>
        <circle className="packet" r="3.5" fill={accent}>
          <animateMotion dur="6s" repeatCount="indefinite" path="M86 134 H411 V214 H595 V134 H930" />
        </circle>
        <Node x={0} y={110} w={86} title="Alert" sub="replay" step={0} />
        <Node x={120} y={110} w={116} title="Triage" sub="context" step={1} />
        <Node x={270} y={110} w={116} title="Planner" sub="plan + budget" step={2} />
        <Node x={436} y={30} w={134} title="Metrics" sub="investigator" step={3} />
        <Node x={436} y={110} w={134} title="Logs" sub="investigator" step={3} />
        <Node x={436} y={190} w={134} title="Traces" sub="investigator" step={3} />
        <Node x={620} y={110} w={116} title="Synthesizer" sub="ranked causes" step={4} />
        <Node x={770} y={110} w={116} title="Verifier" sub="citations" hot step={5} />
        <Node x={930} y={110} w={148} title="Human approval" sub="before any action" hot step={6} />

        <path d="M178 158 V262 M503 238 V262" stroke={line} strokeDasharray="3 4" />
        <rect x="120" y="262" width="450" height="32" rx="5" fill="#151518" stroke={line} />
        <text x="345" y="282" textAnchor="middle" fill="#a5a29b" fontSize="11" className="font-mono">
          custom MCP server · telemetry + knowledge tools
        </text>
      </svg>
    </>
  );
}
