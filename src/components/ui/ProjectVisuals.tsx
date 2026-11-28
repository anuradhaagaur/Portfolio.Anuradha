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
      { id: 'FIR & Exhibits', x: 70, y: 55, r: 16, color: '#A5A19A' },
      { id: 'Telecom Logs', x: 70, y: 165, r: 16, color: '#A5A19A' },
      { id: 'Ingestion Core', x: 185, y: 110, r: 22, color: '#C8B89A' },
      { id: 'NLP Entity Graph', x: 305, y: 65, r: 20, color: '#F4F0E8' },
      { id: 'Contradiction Matrix', x: 305, y: 160, r: 18, color: '#C8B89A' },
      { id: 'XAI Dossier', x: 425, y: 110, r: 22, color: '#F4F0E8' },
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
      <div className="p-4 rounded-sm bg-[#101010] border border-[#C8B89A]/25">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
            SURAAG AI · FORENSIC RELATIONSHIP GRAPH
          </span>
          <span className="font-mono text-[10px] text-[#F4F0E8]">NODE: {activeNode}</span>
        </div>
        <svg viewBox="0 0 490 220" className="w-full h-48">
          {edges.map(([a, b], idx) => (
            <line
              key={idx}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke="#C8B89A"
              strokeOpacity="0.4"
              strokeWidth="1.3"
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
                  fill="#171615"
                  stroke={node.color}
                  strokeWidth={selected ? 2.2 : 1.3}
                />
                <text
                  x={node.x}
                  y={node.y + node.r + 14}
                  textAnchor="middle"
                  fill="#F4F0E8"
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
      <div className="p-4 rounded-sm bg-[#101010] border border-[#C8B89A]/25 space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
            AAVRAN / PACKWISE AI · SCORING ARCHITECTURE
          </span>
          <span className="font-mono text-[10px] text-[#A5A19A]">13+ POLYMER MATRIX</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3 rounded-sm bg-[#171615] border border-[#C8B89A]/15">
            <span className="font-mono text-[10px] text-[#C8B89A] uppercase block mb-2">
              CONCEPTUAL FRAMEWORK (DISCUSSED)
            </span>
            <div className="space-y-2">
              {conceptual.map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between font-mono text-[10px] text-[#F4F0E8] mb-0.5">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <div className="h-1.5 bg-[#242321] rounded overflow-hidden">
                    <div
                      className="h-full bg-[#C8B89A]"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-sm bg-[#171615] border border-[#C8B89A]/15">
            <span className="font-mono text-[10px] text-[#F4F0E8] uppercase block mb-2">
              IMPLEMENTED WEIGHTS (packwise-ai)
            </span>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[10px]">
              {implemented.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between text-[#A5A19A] border-b border-[#242321] pb-0.5"
                >
                  <span className="truncate pr-1">{item.label}</span>
                  <span className="text-[#F4F0E8]">{item.value}%</span>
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
      },
      {
        name: 'Node Beta · Type 2',
        confidence: 'MIXED TELEMETRY',
        freshness: '38m ago',
        detour: '+0.6 km',
      },
      {
        name: 'Node Gamma · Fast DC',
        confidence: 'STALE REPORT',
        freshness: '4h ago',
        detour: '+2.1 km',
      },
    ];
    return (
      <div className="p-4 rounded-sm bg-[#101010] border border-[#C8B89A]/25 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
            PITSTOP.EV · CONFIDENCE HEURISTIC MODEL (CONCEPT)
          </span>
          <span className="font-mono text-[10px] text-[#A5A19A]">SIMULATED</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {stations.map((s) => (
            <div key={s.name} className="p-3 rounded-sm bg-[#171615] border border-[#C8B89A]/20">
              <div className="font-mono text-[11px] font-medium text-[#F4F0E8]">{s.name}</div>
              <div className="font-mono text-[10px] text-[#C8B89A] mt-1">{s.confidence}</div>
              <div className="font-mono text-[10px] text-[#A5A19A] mt-2">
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
      <div className="p-4 rounded-sm bg-[#101010] border border-[#C8B89A]/25">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
            KWIKO · VISION-TO-SKU PIPELINE (CONCEPT)
          </span>
          <span className="font-mono text-[10px] text-[#A5A19A]">5 STAGES</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((st, i) => (
            <React.Fragment key={st}>
              <div className="px-3 py-2 rounded-sm bg-[#171615] border border-[#C8B89A]/20 font-mono text-[11px] text-[#F4F0E8]">
                <span className="text-[#C8B89A] mr-1.5">0{i + 1}</span>
                {st}
              </div>
              {i < steps.length - 1 && <span className="text-[#C8B89A] font-mono">&rarr;</span>}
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
      <div className="p-4 rounded-sm bg-[#101010] border border-[#C8B89A]/25">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
            AUTOMATION CHALLENGE · WORKFLOW RECOGNITION
          </span>
          <span className="font-mono text-[10px] text-[#F4F0E8]">1ST PLACE · 19/20</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {stages.map((st, i) => (
            <div key={st.title} className="p-3 rounded-sm bg-[#171615] border border-[#C8B89A]/20 font-mono">
              <div className="text-[9px] text-[#C8B89A]">NODE 0{i + 1}</div>
              <div className="text-[11px] text-[#F4F0E8] font-medium mt-0.5">{st.title}</div>
              <div className="text-[10px] text-[#A5A19A] mt-1">{st.detail}</div>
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
    <div className="p-4 rounded-sm bg-[#101010] border border-[#C8B89A]/25">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] tracking-widest text-[#C8B89A] uppercase">
          TRAVELMIND.AI · N8N + SERPAPI AUTOMATION FLOW
        </span>
        <span className="font-mono text-[10px] text-[#F4F0E8]">#BuiltWithSerpApi</span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {workflowNodes.map((n, idx) => (
          <React.Fragment key={n.label}>
            <div className="px-3 py-2 rounded-sm bg-[#171615] border border-[#C8B89A]/20 font-mono">
              <div className="text-[11px] text-[#F4F0E8] font-medium">{n.label}</div>
              <div className="text-[9px] text-[#C8B89A]">{n.sub}</div>
            </div>
            {idx < workflowNodes.length - 1 && <span className="text-[#C8B89A] font-mono">&rarr;</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
