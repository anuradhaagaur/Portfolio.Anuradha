import React, { useState } from 'react';
import type { CuratedProject, ProjectVisualKind } from '../../types/portfolio';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  scoringNote?: CuratedProject['scoringNote'];
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ kind, scoringNote }) => {
  const [activeNode, setActiveNode] = useState<string>('Ingestion Core');

  if (kind === 'network-graph') {
    const nodes = [
      { id: 'FIR & Exhibits', x: 70, y: 55, r: 16, color: '#60a5fa' },
      { id: 'Telecom Logs', x: 70, y: 165, r: 16, color: '#60a5fa' },
      { id: 'Ingestion Core', x: 185, y: 110, r: 22, color: '#a855f7' },
      { id: 'NLP Entity Graph', x: 305, y: 65, r: 20, color: '#c084fc' },
      { id: 'Contradiction Matrix', x: 305, y: 160, r: 18, color: '#d4af37' },
      { id: 'XAI Dossier', x: 425, y: 110, r: 22, color: '#e5c76b' },
    ];
    const edges = [
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
      [3, 4],
      [3, 5],
      [4, 5],
    ];

    return (
      <div className="p-4 rounded-sm bg-void/80 border border-portal/30">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] tracking-widest text-portal-electric uppercase">
            SURAAG AI · FORENSIC RELATIONSHIP GRAPH
          </span>
          <span className="font-mono text-[10px] text-gold-light">ACTIVE NODE: {activeNode}</span>
        </div>
        <svg viewBox="0 0 490 220" className="w-full h-48">
          {edges.map(([a, b], idx) => (
            <line
              key={idx}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke="#a855f7"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray={idx % 2 === 0 ? '4 3' : undefined}
            />
          ))}
          {nodes.map((node) => {
            const selected = activeNode === node.id;
            return (
              <g key={node.id} onClick={() => setActiveNode(node.id)} className="cursor-pointer">
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={selected ? node.r + 4 : node.r}
                  fill="#0b0e18"
                  stroke={node.color}
                  strokeWidth={selected ? 2.5 : 1.5}
                />
                <text
                  x={node.x}
                  y={node.y + node.r + 14}
                  textAnchor="middle"
                  fill="#ede8df"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (kind === 'packaging-matrix') {
    const conceptual = scoringNote?.conceptual ?? [];
    const implemented = scoringNote?.implemented ?? [];
    return (
      <div className="p-4 rounded-sm bg-void/80 border border-ether/30 space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-ether-muted uppercase">
            AAVRAN / PACKWISE AI · SCORING ARCHITECTURE
          </span>
          <span className="font-mono text-[10px] text-silver-dim">13+ POLYMER MATRIX</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3 rounded bg-void-navy/80 border border-lavender/15">
            <span className="font-mono text-[10px] text-gold-light uppercase block mb-2">
              CONCEPTUAL FRAMEWORK (DISCUSSED)
            </span>
            <div className="space-y-2">
              {conceptual.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between font-mono text-[10px] text-silver mb-0.5">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="h-1.5 bg-graphite rounded overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-portal to-gold"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded bg-void-navy/80 border border-lavender/15">
            <span className="font-mono text-[10px] text-ether-muted uppercase block mb-2">
              IMPLEMENTED WEIGHTS (packwise-ai)
            </span>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[10px]">
              {implemented.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between text-silver-muted border-b border-lavender/10 pb-0.5"
                >
                  <span className="truncate pr-1">{item.label}</span>
                  <span className="text-ivory">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'ev-confidence') {
    const stations = [
      {
        name: 'Node Alpha · CCS2',
        confidence: 'HIGH SIGNAL',
        freshness: '2m ago',
        detour: '+1.4 km',
        tone: 'text-emerald-400 border-emerald-500/30',
      },
      {
        name: 'Node Beta · Type 2',
        confidence: 'MIXED TELEMETRY',
        freshness: '38m ago',
        detour: '+0.6 km',
        tone: 'text-gold-light border-gold/30',
      },
      {
        name: 'Node Gamma · Fast DC',
        confidence: 'STALE REPORT',
        freshness: '4h ago',
        detour: '+2.1 km',
        tone: 'text-rose-400 border-rose-500/30',
      },
    ];
    return (
      <div className="p-4 rounded-sm bg-void/80 border border-gold/30 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-gold-light uppercase">
            PITSTOP.EV · CONFIDENCE HEURISTIC MODEL (CONCEPT)
          </span>
          <span className="font-mono text-[10px] text-silver-dim">SIMULATED DATA</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {stations.map((s) => (
            <div key={s.name} className={`p-3 rounded bg-void-navy border ${s.tone}`}>
              <div className="font-mono text-[11px] font-semibold text-ivory">{s.name}</div>
              <div className="font-mono text-[10px] mt-1">{s.confidence}</div>
              <div className="font-mono text-[10px] text-silver-dim mt-2">
                Feed: {s.freshness} · {s.detour}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'vision-catalogue') {
    const steps = [
      'Shelf Photo / Rate Card',
      'Vision + OCR Tokens',
      'SKU Normalization',
      'Merchant Verification',
      'Hyperlocal Search',
    ];
    return (
      <div className="p-4 rounded-sm bg-void/80 border border-portal/30">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] tracking-widest text-portal-electric uppercase">
            KWIKO · VISION-TO-SKU PIPELINE (CONCEPT)
          </span>
          <span className="font-mono text-[10px] text-silver-dim">5 STAGES</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((st, i) => (
            <React.Fragment key={st}>
              <div className="px-3 py-2 rounded bg-void-navy border border-lavender/20 font-mono text-[11px] text-ivory">
                <span className="text-gold mr-1.5">0{i + 1}</span>
                {st}
              </div>
              {i < steps.length - 1 && <span className="text-portal-electric font-mono">&rarr;</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'archon-automation') {
    const stages = [
      { title: 'Trigger Event', detail: 'Automated Input' },
      { title: 'Logic & Filter', detail: 'n8n Node Routing' },
      { title: 'Payload Transform', detail: 'Structured Output' },
      { title: 'Leaderboard Score', detail: '19/20 · Best Workflow' },
    ];
    return (
      <div className="p-4 rounded-sm bg-void/80 border border-gold/30">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] tracking-widest text-gold-light uppercase">
            AUTOMATION CHALLENGE · WORKFLOW RECOGNITION
          </span>
          <span className="font-mono text-[10px] text-portal-electric">1ST PLACE · 19/20</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {stages.map((st, i) => (
            <div key={st.title} className="p-3 rounded bg-void-navy border border-gold/25 font-mono">
              <div className="text-[9px] text-gold">NODE 0{i + 1}</div>
              <div className="text-[11px] text-ivory font-semibold mt-0.5">{st.title}</div>
              <div className="text-[10px] text-silver-dim mt-1">{st.detail}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const workflowNodes = [
    { label: 'Trip Prompt', sub: 'n8n Trigger' },
    { label: 'SerpApi Hotels', sub: 'Search Node' },
    { label: 'SerpApi Weather', sub: 'Forecast Node' },
    { label: 'SerpApi Places', sub: 'Attractions' },
    { label: 'Itinerary Output', sub: 'TravelMind UI' },
  ];

  return (
    <div className="p-4 rounded-sm bg-void/80 border border-ether/30">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] tracking-widest text-ether-muted uppercase">
          TRAVELMIND.AI · N8N + SERPAPI AUTOMATION FLOW
        </span>
        <span className="font-mono text-[10px] text-gold-light">#BuiltWithSerpApi</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {workflowNodes.map((n, idx) => (
          <React.Fragment key={n.label}>
            <div className="px-3 py-2 rounded bg-void-navy border border-ether/30 font-mono">
              <div className="text-[11px] text-ivory font-semibold">{n.label}</div>
              <div className="text-[9px] text-ether-muted">{n.sub}</div>
            </div>
            {idx < workflowNodes.length - 1 && <span className="text-gold font-mono">&rarr;</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
