import { ArrowRight } from 'lucide-react';
import type { FocusNode } from '../data/resumeData';

interface SystemExplorerProps {
  nodes: FocusNode[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function SystemExplorer({ nodes, activeId, onSelect }: SystemExplorerProps) {
  const active = nodes.find((node) => node.id === activeId) ?? nodes[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-6 backdrop-blur-sm sm:p-8">
      <div>
        <div className="mb-5 flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Core Engineering Focus
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-muted)]">Select a pillar</span>
        </div>

        <div
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          role="tablist"
          aria-label="Core engineering focus areas"
        >
          {nodes.map((node, index) => {
            const isSelected = node.id === active.id;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelect(node.id)}
                className={`group flex min-h-[92px] cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-[var(--accent-blue)] bg-[#142340] text-white'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/70 text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                    0{index + 1}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                      isSelected
                        ? 'translate-x-0.5 text-[var(--accent-soft)]'
                        : 'text-slate-500 group-hover:translate-x-0.5 group-hover:text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <div className="text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                    {node.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--ink-muted)]">{node.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            {active.title}
          </h3>
          <span className="text-xs font-medium text-[var(--accent-soft)]">
            Applied in {active.projectRef}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">{active.summary}</p>
        <p className="mt-3 font-mono-tech text-xs leading-relaxed text-[var(--ink-muted)]">
          {active.tools.join(' · ')}
        </p>
      </div>
    </div>
  );
}

export function TripMateDiagram() {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#080d18] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-[var(--ink-secondary)]">
          Multi-Agent Planning Flow
        </span>
        <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
          LangGraph · 3 Live APIs
        </span>
      </div>
      <svg
        viewBox="0 0 600 198"
        className="h-auto w-full"
        role="img"
        aria-label="TripMate AI architecture diagram connecting user preferences to a LangGraph orchestrator, AviationStack, TavilySearch, and OpenWeather APIs, and finally an itinerary generator."
      >
        <rect x="12" y="66" width="112" height="66" rx="10" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="68" y="94" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          User Query
        </text>
        <text x="68" y="112" textAnchor="middle" fill="#8fa1b9" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Budget &amp; Dates
        </text>

        <line x1="124" y1="99" x2="158" y2="99" stroke="#3b82f6" strokeWidth="1.5" />
        <polygon points="158,95 166,99 158,103" fill="#3b82f6" />

        <rect x="166" y="54" width="128" height="90" rx="10" fill="#142340" stroke="#3b82f6" strokeWidth="1.5" />
        <text x="230" y="90" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          LangGraph
        </text>
        <text x="230" y="108" textAnchor="middle" fill="#93c5fd" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          Agent Router
        </text>
        <text x="230" y="125" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          LangChain + LLM
        </text>

        <line x1="294" y1="78" x2="334" y2="38" stroke="#475c82" strokeWidth="1.3" />
        <line x1="294" y1="99" x2="334" y2="99" stroke="#475c82" strokeWidth="1.3" />
        <line x1="294" y1="120" x2="334" y2="160" stroke="#475c82" strokeWidth="1.3" />

        <rect x="334" y="14" width="124" height="48" rx="8" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="396" y="35" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          AviationStack
        </text>
        <text x="396" y="50" textAnchor="middle" fill="#8fa1b9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Flight Search
        </text>

        <rect x="334" y="75" width="124" height="48" rx="8" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="396" y="96" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Tavily Search
        </text>
        <text x="396" y="111" textAnchor="middle" fill="#8fa1b9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Hotel Discovery
        </text>

        <rect x="334" y="136" width="124" height="48" rx="8" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="396" y="157" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          OpenWeather
        </text>
        <text x="396" y="172" textAnchor="middle" fill="#8fa1b9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Live Forecast
        </text>

        <line x1="458" y1="38" x2="486" y2="82" stroke="#475c82" strokeWidth="1.3" />
        <line x1="458" y1="99" x2="486" y2="99" stroke="#475c82" strokeWidth="1.3" />
        <line x1="458" y1="160" x2="486" y2="116" stroke="#475c82" strokeWidth="1.3" />

        <rect x="486" y="64" width="102" height="70" rx="10" fill="#101829" stroke="#4d6794" strokeWidth="1.2" />
        <text x="537" y="94" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Itinerary
        </text>
        <text x="537" y="112" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Personalized
        </text>
      </svg>
    </div>
  );
}

export function ShubexDiagram() {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#080d18] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-[var(--ink-secondary)]">
          RAG Chatbot &amp; AWS CI/CD
        </span>
        <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
          FastAPI · Docker · EC2
        </span>
      </div>
      <svg
        viewBox="0 0 600 198"
        className="h-auto w-full"
        role="img"
        aria-label="ShubEX architecture diagram showing FastAPI backend, LangGraph and Google Gemini agent connected to ChromaDB, SQLite, and Tavily Search, deployed with Docker, GitHub Actions, AWS ECR, and EC2."
      >
        <rect x="14" y="20" width="112" height="62" rx="10" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="70" y="47" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          FastAPI
        </text>
        <text x="70" y="65" textAnchor="middle" fill="#8fa1b9" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          REST Endpoints
        </text>

        <line x1="126" y1="51" x2="162" y2="51" stroke="#3b82f6" strokeWidth="1.5" />
        <polygon points="162,47 170,51 162,55" fill="#3b82f6" />

        <rect x="170" y="16" width="150" height="70" rx="10" fill="#142340" stroke="#3b82f6" strokeWidth="1.5" />
        <text x="245" y="45" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          LangGraph + Gemini
        </text>
        <text x="245" y="64" textAnchor="middle" fill="#93c5fd" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          Document QA &amp; Tools
        </text>

        <line x1="320" y1="32" x2="366" y2="30" stroke="#475c82" strokeWidth="1.3" />
        <line x1="320" y1="51" x2="366" y2="70" stroke="#475c82" strokeWidth="1.3" />
        <line x1="320" y1="70" x2="366" y2="108" stroke="#475c82" strokeWidth="1.3" />

        <rect x="366" y="12" width="218" height="32" rx="7" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="475" y="32" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          ChromaDB · Vector RAG
        </text>

        <rect x="366" y="53" width="218" height="32" rx="7" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="475" y="73" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          Tavily · Live Web Search
        </text>

        <rect x="366" y="94" width="218" height="32" rx="7" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="475" y="114" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          SQLite · Session Memory
        </text>

        <line x1="14" y1="138" x2="584" y2="138" stroke="#1f2d45" strokeDasharray="4 4" strokeWidth="1" />

        <rect x="14" y="152" width="124" height="36" rx="8" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="76" y="174" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          GitHub Actions
        </text>
        <line x1="138" y1="170" x2="164" y2="170" stroke="#4d6794" strokeWidth="1.3" />
        <polygon points="164,166 172,170 164,174" fill="#4d6794" />

        <rect x="172" y="152" width="114" height="36" rx="8" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="229" y="174" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          Docker Build
        </text>
        <line x1="286" y1="170" x2="312" y2="170" stroke="#4d6794" strokeWidth="1.3" />
        <polygon points="312,166 320,170 312,174" fill="#4d6794" />

        <rect x="320" y="152" width="118" height="36" rx="8" fill="#101829" stroke="#2c3e5e" strokeWidth="1.2" />
        <text x="379" y="174" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          AWS ECR
        </text>
        <line x1="438" y1="170" x2="464" y2="170" stroke="#4d6794" strokeWidth="1.3" />
        <polygon points="464,166 472,170 464,174" fill="#4d6794" />

        <rect x="472" y="152" width="112" height="36" rx="8" fill="#142340" stroke="#3b82f6" strokeWidth="1.2" />
        <text x="528" y="174" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
          AWS EC2
        </text>
      </svg>
    </div>
  );
}
