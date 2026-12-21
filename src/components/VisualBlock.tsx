import type { VisualSpec } from '../types/quiz';
import { MathText } from './MathText';

interface VisualBlockProps {
  visual: VisualSpec;
  accentHex?: string;
}

function DigraphSvg({
  title,
  nodes,
  edges,
  accentHex = '#4338CA',
}: {
  title?: string;
  nodes: string[];
  edges: [string, string][];
  accentHex?: string;
}) {
  const cx = 160;
  const cy = 125;
  const r = 78;
  const posMap = new Map<string, { x: number; y: number }>();

  nodes.forEach((n, i) => {
    const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2;
    posMap.set(n, {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    });
  });

  const edgeSet = new Set(edges.map(([a, b]) => `${a}->${b}`));

  return (
    <div className="rounded-2xl border-2 border-[#334155] bg-[#F8FAFC] text-zinc-900 p-4 shadow-inner">
      {title && (
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-2">
          {title}
        </p>
      )}
      <svg viewBox="0 0 320 250" className="w-full max-w-[320px] mx-auto overflow-visible">
        <defs>
          <marker
            id="arrow-head"
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path d="M0,1 L7,4 L0,7 Z" fill={accentHex} />
          </marker>
        </defs>

        {edges.map(([from, to], idx) => {
          const p1 = posMap.get(from);
          const p2 = posMap.get(to);
          if (!p1 || !p2) return null;

          // Self-loop
          if (from === to) {
            const dx = p1.x - cx;
            const dy = p1.y - cy;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            const px = -uy;
            const py = ux;
            const sx = p1.x + ux * 15 - px * 8;
            const sy = p1.y + uy * 15 - py * 8;
            const ex = p1.x + ux * 17 + px * 8;
            const ey = p1.y + uy * 17 + py * 8;
            const c1x = p1.x + ux * 46 - px * 22;
            const c1y = p1.y + uy * 46 - py * 22;
            const c2x = p1.x + ux * 46 + px * 22;
            const c2y = p1.y + uy * 46 + py * 22;
            return (
              <path
                key={idx}
                d={`M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`}
                fill="none"
                stroke={accentHex}
                strokeWidth="1.8"
                markerEnd="url(#arrow-head)"
              />
            );
          }

          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.hypot(dx, dy) || 1;
          const ux = dx / dist;
          const uy = dy / dist;
          const nodeRadius = 17;
          const hasReverse = edgeSet.has(`${to}->${from}`);

          if (hasReverse) {
            const nx = -uy;
            const ny = ux;
            const curveOffset = 18;
            const mx = (p1.x + p2.x) / 2 + nx * curveOffset;
            const my = (p1.y + p2.y) / 2 + ny * curveOffset;
            const sx = p1.x + ux * nodeRadius + nx * 4;
            const sy = p1.y + uy * nodeRadius + ny * 4;
            const ex = p2.x - ux * (nodeRadius + 2) + nx * 4;
            const ey = p2.y - uy * (nodeRadius + 2) + ny * 4;
            return (
              <path
                key={idx}
                d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`}
                fill="none"
                stroke={accentHex}
                strokeWidth="1.8"
                markerEnd="url(#arrow-head)"
              />
            );
          }

          return (
            <line
              key={idx}
              x1={p1.x + ux * nodeRadius}
              y1={p1.y + uy * nodeRadius}
              x2={p2.x - ux * (nodeRadius + 2)}
              y2={p2.y - uy * (nodeRadius + 2)}
              stroke={accentHex}
              strokeWidth="1.8"
              markerEnd="url(#arrow-head)"
            />
          );
        })}

        {nodes.map((n) => {
          const p = posMap.get(n)!;
          return (
            <g key={n}>
              <circle
                cx={p.x}
                cy={p.y}
                r="16"
                fill="#FFFFFF"
                stroke="#18181B"
                strokeWidth="1.8"
              />
              <text
                x={p.x}
                y={p.y + 4}
                textAnchor="middle"
                className="text-xs font-mono font-semibold fill-zinc-900"
              >
                {n}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function VennSvg({
  title,
  sets,
  labels,
  regions,
  accentHex = '#4338CA',
}: {
  title?: string;
  sets: 2 | 3;
  labels: string[];
  regions: Record<string, string>;
  accentHex?: string;
}) {
  return (
    <div className="rounded-2xl border-2 border-[#334155] bg-[#F8FAFC] text-zinc-900 p-4 shadow-inner">
      {title && (
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-2">
          {title}
        </p>
      )}
      {sets === 2 ? (
        <svg viewBox="0 0 320 190" className="w-full max-w-[340px] mx-auto">
          <rect x="8" y="8" width="304" height="174" rx="10" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <text x="20" y="26" className="text-[11px] font-mono font-semibold fill-zinc-500">U</text>
          <circle cx="122" cy="98" r="58" fill={accentHex} fillOpacity="0.10" stroke={accentHex} strokeWidth="2" />
          <circle cx="198" cy="98" r="58" fill="#0F766E" fillOpacity="0.10" stroke="#0F766E" strokeWidth="2" />
          <text x="86" y="36" textAnchor="middle" className="text-xs font-bold fill-zinc-800">{labels[0] ?? 'A'}</text>
          <text x="234" y="36" textAnchor="middle" className="text-xs font-bold fill-zinc-800">{labels[1] ?? 'B'}</text>
          <text x="95" y="102" textAnchor="middle" className="text-xs font-mono font-semibold fill-zinc-900">{regions.onlyA ?? ''}</text>
          <text x="160" y="102" textAnchor="middle" className="text-xs font-mono font-semibold fill-zinc-900">{regions.both ?? ''}</text>
          <text x="225" y="102" textAnchor="middle" className="text-xs font-mono font-semibold fill-zinc-900">{regions.onlyB ?? ''}</text>
          <text x="282" y="168" textAnchor="end" className="text-xs font-mono fill-zinc-600">{regions.outside ?? ''}</text>
        </svg>
      ) : (
        <svg viewBox="0 0 320 220" className="w-full max-w-[340px] mx-auto">
          <rect x="8" y="8" width="304" height="204" rx="10" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <text x="20" y="26" className="text-[11px] font-mono font-semibold fill-zinc-500">U</text>
          <circle cx="128" cy="90" r="50" fill={accentHex} fillOpacity="0.08" stroke={accentHex} strokeWidth="1.8" />
          <circle cx="192" cy="90" r="50" fill="#0F766E" fillOpacity="0.08" stroke="#0F766E" strokeWidth="1.8" />
          <circle cx="160" cy="142" r="50" fill="#B45309" fillOpacity="0.08" stroke="#B45309" strokeWidth="1.8" />
          <text x="82" y="45" textAnchor="middle" className="text-xs font-bold fill-zinc-800">{labels[0] ?? 'A'}</text>
          <text x="238" y="45" textAnchor="middle" className="text-xs font-bold fill-zinc-800">{labels[1] ?? 'B'}</text>
          <text x="160" y="203" textAnchor="middle" className="text-xs font-bold fill-zinc-800">{labels[2] ?? 'C'}</text>
          <text x="108" y="82" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-zinc-900">{regions.A ?? ''}</text>
          <text x="212" y="82" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-zinc-900">{regions.B ?? ''}</text>
          <text x="160" y="165" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-zinc-900">{regions.C ?? ''}</text>
          <text x="160" y="78" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-zinc-900">{regions.AB ?? ''}</text>
          <text x="130" y="126" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-zinc-900">{regions.AC ?? ''}</text>
          <text x="190" y="126" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-zinc-900">{regions.BC ?? ''}</text>
          <text x="160" y="112" textAnchor="middle" className="text-[11px] font-mono font-bold fill-zinc-950">{regions.ABC ?? ''}</text>
        </svg>
      )}
    </div>
  );
}

function LogicGateSvg({
  title,
  inputs,
  nodes,
  outputId,
  outputName = 'z',
  accentHex = '#4338CA',
}: {
  title?: string;
  inputs: string[];
  nodes: { id: string; gate: string; inputs: string[]; outputLabel?: string }[];
  outputId: string;
  outputName?: string;
  accentHex?: string;
}) {
  // Tata letak deterministik berdasarkan urutan topologis sederhana (level = 1 + max level input)
  const levelMap = new Map<string, number>();
  inputs.forEach((inp) => levelMap.set(inp, 0));

  for (let pass = 0; pass < nodes.length + 1; pass++) {
    for (const node of nodes) {
      const maxIn = Math.max(0, ...node.inputs.map((i) => levelMap.get(i) ?? 0));
      levelMap.set(node.id, maxIn + 1);
    }
  }

  const maxLevel = Math.max(1, ...nodes.map((n) => levelMap.get(n.id) ?? 1));
  const width = Math.max(340, (maxLevel + 1) * 115 + 70);

  const pos = new Map<string, { x: number; y: number }>();
  const inputSpacing = Math.max(44, 150 / Math.max(1, inputs.length));
  inputs.forEach((inp, i) => {
    pos.set(inp, { x: 34, y: 42 + i * inputSpacing });
  });

  const nodesByLevel = new Map<number, typeof nodes>();
  for (const n of nodes) {
    const lv = levelMap.get(n.id) ?? 1;
    const list = nodesByLevel.get(lv) ?? [];
    list.push(n);
    nodesByLevel.set(lv, list);
  }

  nodesByLevel.forEach((list, lv) => {
    const step = 160 / (list.length + 1);
    list.forEach((n, idx) => {
      pos.set(n.id, { x: 40 + lv * 115, y: 20 + (idx + 1) * step });
    });
  });

  const height = Math.max(185, 50 + inputs.length * inputSpacing);
  const outPos = pos.get(outputId);

  return (
    <div className="rounded-2xl border-2 border-[#334155] bg-[#F8FAFC] text-zinc-900 p-4 overflow-x-auto shadow-inner">
      {title && (
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-2">
          {title}
        </p>
      )}
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-[520px] mx-auto">
        {inputs.map((inp) => {
          const p = pos.get(inp)!;
          return (
            <g key={inp}>
              <circle cx={p.x} cy={p.y} r="4" fill={accentHex} />
              <text x={p.x - 12} y={p.y + 4} textAnchor="end" className="text-xs font-mono font-bold fill-zinc-900">
                {inp}
              </text>
            </g>
          );
        })}

        {nodes.map((node) => {
          const np = pos.get(node.id)!;
          return (
            <g key={node.id}>
              {node.inputs.map((srcId, i) => {
                const sp = pos.get(srcId);
                if (!sp) return null;
                const yOffset = node.inputs.length === 1 ? 0 : i === 0 ? -10 : 10;
                const midX = (sp.x + 26 + np.x - 28) / 2;
                return (
                  <path
                    key={`${node.id}-${srcId}-${i}`}
                    d={`M ${sp.x} ${sp.y} L ${midX} ${sp.y} L ${midX} ${np.y + yOffset} L ${np.x - 26} ${np.y + yOffset}`}
                    fill="none"
                    stroke="#52525B"
                    strokeWidth="1.6"
                  />
                );
              })}

              <rect
                x={np.x - 26}
                y={np.y - 18}
                width="52"
                height="36"
                rx={node.gate === 'NOT' ? 4 : 10}
                fill="#FFFFFF"
                stroke="#18181B"
                strokeWidth="1.8"
              />
              {(node.gate === 'NOT' || node.gate === 'NAND' || node.gate === 'NOR' || node.gate === 'XNOR') && (
                <circle cx={np.x + 30} cy={np.y} r="4" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
              )}
              <text
                x={np.x}
                y={np.y + 4}
                textAnchor="middle"
                className="text-[11px] font-mono font-bold fill-zinc-900"
              >
                {node.gate}
              </text>
              {node.outputLabel && (
                <text
                  x={np.x + 38}
                  y={np.y - 8}
                  className="text-[10px] font-mono fill-zinc-500"
                >
                  {node.outputLabel}
                </text>
              )}
            </g>
          );
        })}

        {outPos && (
          <g>
            <line
              x1={outPos.x + 34}
              y1={outPos.y}
              x2={outPos.x + 76}
              y2={outPos.y}
              stroke={accentHex}
              strokeWidth="2"
            />
            <circle cx={outPos.x + 76} cy={outPos.y} r="4" fill={accentHex} />
            <text
              x={outPos.x + 86}
              y={outPos.y + 4}
              className="text-xs font-mono font-bold fill-zinc-900"
            >
              {outputName}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

function EconChartSvg({
  title,
  chartType,
  annotations,
  accentHex = '#B45309',
}: {
  title?: string;
  chartType: 'ae-y' | 'injection-leakage' | 'mei' | 'gap';
  annotations?: Record<string, string>;
  accentHex?: string;
}) {
  return (
    <div className="rounded-2xl border-2 border-[#334155] bg-[#F8FAFC] text-zinc-900 p-4 shadow-inner">
      {title && (
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-2">
          {title}
        </p>
      )}
      <svg viewBox="0 0 320 200" className="w-full max-w-[340px] mx-auto">
        <line x1="40" y1="20" x2="40" y2="170" stroke="#18181B" strokeWidth="1.6" />
        <line x1="40" y1="170" x2="295" y2="170" stroke="#18181B" strokeWidth="1.6" />

        {chartType === 'ae-y' && (
          <>
            <line x1="40" y1="170" x2="265" y2="25" stroke="#71717A" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="268" y="28" className="text-[10px] font-mono fill-zinc-600">Y = AE (45°)</text>
            <line x1="40" y1="115" x2="275" y2="50" stroke={accentHex} strokeWidth="2.2" />
            <text x="278" y="54" className="text-[10px] font-mono font-bold fill-amber-800">{annotations?.ae ?? 'AE'}</text>
            <circle cx="176" cy="78" r="4" fill={accentHex} />
            <line x1="176" y1="78" x2="176" y2="170" stroke="#A1A1AA" strokeDasharray="3 3" />
            <text x="176" y="185" textAnchor="middle" className="text-[10px] font-mono fill-zinc-700">{annotations?.ye ?? 'Ye'}</text>
            <text x="16" y="25" className="text-[10px] font-mono fill-zinc-600">AE</text>
            <text x="290" y="185" className="text-[10px] font-mono fill-zinc-600">Y</text>
          </>
        )}

        {chartType === 'injection-leakage' && (
          <>
            <line x1="40" y1="145" x2="285" y2="145" stroke="#D4D4D8" strokeWidth="1" />
            <line x1="40" y1="90" x2="275" y2="90" stroke="#0F766E" strokeWidth="2" />
            <text x="278" y="94" className="text-[10px] font-mono font-bold fill-teal-800">{annotations?.inj ?? 'I+G+X'}</text>
            <line x1="40" y1="168" x2="265" y2="42" stroke={accentHex} strokeWidth="2" />
            <text x="266" y="42" className="text-[10px] font-mono font-bold fill-amber-800">{annotations?.leak ?? 'S+T+M'}</text>
            <circle cx="179" cy="90" r="4" fill={accentHex} />
            <line x1="179" y1="90" x2="179" y2="170" stroke="#A1A1AA" strokeDasharray="3 3" />
            <text x="179" y="185" textAnchor="middle" className="text-[10px] font-mono fill-zinc-700">{annotations?.ye ?? 'Ye'}</text>
            <text x="290" y="185" className="text-[10px] font-mono fill-zinc-600">Y</text>
          </>
        )}

        {chartType === 'mei' && (
          <>
            <line x1="70" y1="35" x2="250" y2="155" stroke={accentHex} strokeWidth="2.2" />
            <text x="245" y="145" className="text-[10px] font-mono font-bold fill-amber-800">MEI</text>
            <line x1="40" y1="75" x2="260" y2="75" stroke="#71717A" strokeDasharray="3 3" />
            <line x1="130" y1="75" x2="130" y2="170" stroke="#71717A" strokeDasharray="3 3" />
            <text x="24" y="78" className="text-[10px] font-mono fill-zinc-700">r₀</text>
            <text x="130" y="185" textAnchor="middle" className="text-[10px] font-mono fill-zinc-700">I₀</text>
            <text x="12" y="26" className="text-[10px] font-mono fill-zinc-600">r, R</text>
            <text x="288" y="185" className="text-[10px] font-mono fill-zinc-600">I</text>
          </>
        )}

        {chartType === 'gap' && (
          <>
            <line x1="40" y1="170" x2="265" y2="25" stroke="#71717A" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="40" y1="120" x2="270" y2="62" stroke={accentHex} strokeWidth="2" />
            <line x1="195" y1="70" x2="195" y2="170" stroke="#DC2626" strokeDasharray="3 3" />
            <line x1="150" y1="93" x2="150" y2="170" stroke="#18181B" strokeDasharray="3 3" />
            <text x="150" y="185" textAnchor="middle" className="text-[10px] font-mono fill-zinc-700">Y₀</text>
            <text x="195" y="185" textAnchor="middle" className="text-[10px] font-mono fill-red-700">Yf</text>
          </>
        )}
      </svg>
    </div>
  );
}

export function VisualBlock({ visual, accentHex }: VisualBlockProps) {
  switch (visual.kind) {
    case 'table':
      return (
        <div className="rounded-2xl border border-white/[0.08] bg-[#121319] overflow-hidden">
          {visual.title && (
            <div className="px-4 py-2.5 bg-[#1B1D26] border-b border-white/[0.08] text-xs font-mono font-bold uppercase tracking-wider text-white">
              {visual.title}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-white/[0.03] border-b border-white/[0.08]">
                  {visual.headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-3.5 py-2.5 text-left text-xs font-bold text-[#D1D5DB] whitespace-nowrap"
                    >
                      <MathText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {visual.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-white/[0.02]">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3.5 py-2 text-[#F4F5F8] tabular-nums whitespace-nowrap"
                      >
                        <MathText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'quote':
      return (
        <div
          className="rounded-2xl border border-white/[0.08] bg-[#121319] p-4 border-l-4"
          style={{ borderLeftColor: accentHex ?? '#FFFFFF' }}
        >
          {visual.label && (
            <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#9EA3B0] mb-1.5">
              {visual.label}
            </p>
          )}
          <div className="text-sm leading-relaxed text-[#F4F5F8]">
            <MathText text={visual.text} />
          </div>
          {visual.source && (
            <p className="mt-2 text-xs font-medium text-[#A1A8B8]">Sumber: {visual.source}</p>
          )}
        </div>
      );

    case 'digraph':
      return (
        <DigraphSvg
          title={visual.title}
          nodes={visual.nodes}
          edges={visual.edges}
          accentHex={accentHex}
        />
      );

    case 'venn':
      return (
        <VennSvg
          title={visual.title}
          sets={visual.sets}
          labels={visual.labels}
          regions={visual.regions}
          accentHex={accentHex}
        />
      );

    case 'logic-gate':
      return (
        <LogicGateSvg
          title={visual.title}
          inputs={visual.inputs}
          nodes={visual.nodes}
          outputId={visual.outputId}
          outputName={visual.outputName}
          accentHex={accentHex}
        />
      );

    case 'econ-chart':
      return (
        <EconChartSvg
          title={visual.title}
          chartType={visual.chartType}
          annotations={visual.annotations}
          accentHex={accentHex}
        />
      );
  }
}
