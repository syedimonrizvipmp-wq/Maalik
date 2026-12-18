import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Maximize2,
  Minimize2,
  Network,
  RotateCcw,
  Search,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { CONCEPT_EDGES, CONCEPT_NODES, MIND_MAP_ROOT } from '../data/analyticsModel';
import { CONCEPT_EDGES_UR, CONCEPT_NODES_UR, MIND_MAP_ROOT_UR } from '../data/analyticsUrdu';
import { LETTER_SECTIONS } from '../data/letter53Data';
import { LETTER_SECTIONS_UR } from '../data/letter53Urdu';
import { ConceptCategory, ConceptNode, Language, MindMapNode } from '../types/letter';

interface NetworkAndMindMapProps {
  language: Language;
  onNavigateToSection: (sectionId: string) => void;
}

const CATEGORY_COLORS: Record<
  ConceptCategory,
  { fill: string; stroke: string; labelEn: string; labelUr: string }
> = {
  virtue: { fill: '#1e3a8a', stroke: '#1e3a8a', labelEn: 'Core Virtue', labelUr: 'بنیادی قدر' },
  practice: { fill: '#0f766e', stroke: '#0f766e', labelEn: 'Leadership Practice', labelUr: 'عملی اصول' },
  stakeholder: { fill: '#b45309', stroke: '#b45309', labelEn: 'Societal Group', labelUr: 'سماجی طبقہ' },
  institution: { fill: '#047857', stroke: '#047857', labelEn: 'Institution', labelUr: 'ادارہ' },
  hazard: { fill: '#b91c1c', stroke: '#b91c1c', labelEn: 'Moral Hazard', labelUr: 'اخلاقی خطرہ' }
};

function computeInitialPositions(nodes: ConceptNode[]): Record<string, { x: number; y: number }> {
  const centerX = 460;
  const centerY = 290;
  const preset: Record<string, { x: number; y: number }> = {
    justice: { x: centerX - 45, y: centerY - 25 },
    compassion: { x: centerX + 85, y: centerY - 60 },
    'self-restraint': { x: centerX - 175, y: centerY - 90 },
    'good-deeds': { x: centerX - 270, y: centerY + 15 },
    'truth-counsel': { x: centerX - 280, y: centerY - 180 },
    'open-access': { x: centerX + 220, y: centerY - 145 },
    'covenant-peace': { x: centerX - 255, y: centerY + 170 },
    masses: { x: centerX + 60, y: centerY + 85 },
    'privileged-few': { x: centerX - 65, y: centerY + 150 },
    'poor-needy': { x: centerX + 280, y: centerY - 15 },
    cultivators: { x: centerX + 140, y: centerY + 195 },
    merchants: { x: centerX + 315, y: centerY + 135 },
    judiciary: { x: centerX - 60, y: centerY - 180 },
    army: { x: centerX + 235, y: centerY + 210 },
    administration: { x: centerX + 95, y: centerY - 195 },
    'flattery-pride': { x: centerX - 325, y: centerY - 80 },
    'nepotism-greed': { x: centerX - 145, y: centerY + 210 },
    'aloofness-gossip': { x: centerX + 335, y: centerY - 190 },
    'fiscal-transparency': { x: centerX + 190, y: centerY + 55 }
  };

  const out: Record<string, { x: number; y: number }> = {};
  nodes.forEach((n, idx) => {
    if (preset[n.id]) {
      out[n.id] = { ...preset[n.id] };
    } else {
      const angle = (idx / nodes.length) * Math.PI * 2;
      out[n.id] = {
        x: centerX + Math.cos(angle) * 210,
        y: centerY + Math.sin(angle) * 170
      };
    }
  });
  return out;
}

const PILLAR_STYLES: Record<
  MindMapNode['pillarColor'],
  { border: string; bg: string; accent: string }
> = {
  lapis: { border: '#1e3a8a', bg: '#eff6ff', accent: '#1e3a8a' },
  emerald: { border: '#047857', bg: '#ecfdf5', accent: '#047857' },
  amber: { border: '#b45309', bg: '#fffbeb', accent: '#b45309' },
  slate: { border: '#3f3f46', bg: '#f4f4f5', accent: '#27272a' },
  crimson: { border: '#b91c1c', bg: '#fef2f2', accent: '#b91c1c' }
};

export const NetworkAndMindMap: React.FC<NetworkAndMindMapProps> = ({
  language,
  onNavigateToSection
}) => {
  const isUrdu = language === 'ur';
  const nodes = isUrdu ? CONCEPT_NODES_UR : CONCEPT_NODES;
  const edges = isUrdu ? CONCEPT_EDGES_UR : CONCEPT_EDGES;
  const mindMapRoot = isUrdu ? MIND_MAP_ROOT_UR : MIND_MAP_ROOT;
  const sections = isUrdu ? LETTER_SECTIONS_UR : LETTER_SECTIONS;
  const ArrowIcon = isUrdu ? ArrowLeft : ArrowRight;

  const [subMode, setSubMode] = useState<'network' | 'mindmap'>('network');

  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    computeInitialPositions(CONCEPT_NODES)
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>('fiscal-transparency');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ConceptCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [zoom, setZoom] = useState(1);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    root: true,
    'mm-self': true,
    'mm-empathy': true,
    'mm-counsel': false,
    'mm-institutions': false,
    'mm-economy': false,
    'mm-peace': false,
    'mm-fiscal': true
  });
  const [selectedMindNodeId, setSelectedMindNodeId] = useState<string>('mm-fiscal');

  const selectedMindNode = useMemo(() => {
    if (selectedMindNodeId === mindMapRoot.id) return mindMapRoot;
    for (const pillar of mindMapRoot.children || []) {
      if (pillar.id === selectedMindNodeId) return pillar;
      for (const leaf of pillar.children || []) {
        if (leaf.id === selectedMindNodeId) return leaf;
      }
    }
    return mindMapRoot;
  }, [mindMapRoot, selectedMindNodeId]);

  const visibleNodes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return nodes.filter((n) => {
      const catMatch = categoryFilter === 'all' || n.category === categoryFilter;
      const queryMatch =
        !q ||
        n.label.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [nodes, categoryFilter, searchTerm]);

  const visibleNodeIds = useMemo(() => new Set(visibleNodes.map((n) => n.id)), [visibleNodes]);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || nodes[0],
    [nodes, selectedNodeId]
  );

  const connectedEdges = useMemo(() => {
    return edges.filter(
      (e) => e.source === selectedNode.id || e.target === selectedNode.id
    );
  }, [edges, selectedNode]);

  const neighborIds = useMemo(() => {
    const set = new Set<string>([selectedNode.id]);
    connectedEdges.forEach((e) => {
      set.add(e.source);
      set.add(e.target);
    });
    return set;
  }, [connectedEdges, selectedNode.id]);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = 920 / rect.width;
    const scaleY = 580 / rect.height;
    const rawX = (e.clientX - rect.left) * scaleX;
    const rawY = (e.clientY - rect.top) * scaleY;
    const x = Math.max(70, Math.min(850, 460 + (rawX - 460) / zoom));
    const y = Math.max(45, Math.min(535, 290 + (rawY - 290) / zoom));
    setPositions((prev) => ({
      ...prev,
      [draggingId]: { x, y }
    }));
  };

  const toggleMindBranch = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllMindBranches = (open: boolean) => {
    const next: Record<string, boolean> = { root: true };
    mindMapRoot.children?.forEach((p) => {
      next[p.id] = open;
    });
    setExpandedIds(next);
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-7 px-4 py-6 sm:space-y-8 sm:px-6 sm:py-10 lg:px-8 2xl:px-10">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col gap-4 border-b pb-6 md:flex-row md:items-end md:justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl xl:text-4xl">
            {isUrdu
              ? 'فلسفیانہ روابط اور تصوراتی ڈھانچہ'
              : 'Philosophical Connections & Conceptual Architecture'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm" style={{ color: 'var(--text-secondary)' }}>
            {isUrdu
              ? 'خط ۵۳ کو یا تو اخلاقی اقدار، سماجی طبقات، مالی جوابدہی اور خطرات کے باہمی نیٹ ورک گراف کے طور پر دیکھیں، یا بنیادی اصول سے روزمرہ عادت تک ذہنی نقشے (Mind-Map) میں سمجھیں۔'
              : 'Navigate Letter 53 either as an interconnected web of virtues, classes, fiscal accountability, and hazards, or as a structured hierarchical mind-map from root axiom to daily habit.'}
          </p>
        </div>

        <div className="flex w-full flex-wrap self-start rounded-xl border p-1 md:w-auto" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}>
          <button
            type="button"
            onClick={() => setSubMode('network')}
            className={`inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
              subMode === 'network' ? 'bg-white text-blue-900 shadow-xs font-semibold' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <Network className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isUrdu ? 'تصوراتی نیٹ ورک گراف' : 'Concept Network Graph'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubMode('mindmap')}
            className={`inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
              subMode === 'mindmap' ? 'bg-white text-blue-900 shadow-xs font-semibold' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <GitBranch className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isUrdu ? 'فلسفیانہ ذہنی نقشہ' : 'Philosophical Mind-Map'}</span>
          </button>
        </div>
      </div>

      {subMode === 'network' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Network Canvas */}
          <div
            className="flex min-w-0 flex-col rounded-2xl border p-4 sm:p-5 lg:col-span-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            {/* Filter & Zoom Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    categoryFilter === 'all'
                      ? 'bg-zinc-900 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {isUrdu ? `سب (${nodes.length})` : `All (${nodes.length})`}
                </button>
                {(Object.keys(CATEGORY_COLORS) as ConceptCategory[]).map((cat) => {
                  const meta = CATEGORY_COLORS[cat];
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-zinc-900 text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: meta.fill }}
                        aria-hidden="true"
                      />
                      <span>{isUrdu ? meta.labelUr : meta.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-2.5 start-2.5 h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={isUrdu ? 'تصور تلاش کریں...' : 'Find concept...'}
                    aria-label={isUrdu ? 'تصورات تلاش کریں' : 'Filter concepts by name'}
                    className="h-9 w-40 rounded-lg border ps-8 pe-2 text-xs focus:border-blue-800 focus:outline-none sm:w-44"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}
                  aria-label="Zoom in graph"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border hover:bg-zinc-50"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                  aria-label="Zoom out graph"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border hover:bg-zinc-50"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setPositions(computeInitialPositions(nodes));
                  }}
                  aria-label="Reset graph layout"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border hover:bg-zinc-50"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Interactive SVG Graph (LTR coordinates, Urdu Nastaleeq labels with crisp stroke halo) */}
            <div className="relative mt-4 overflow-x-auto overflow-y-hidden rounded-xl border" dir="ltr" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
              <svg
                ref={svgRef}
                viewBox="0 0 920 580"
                className="h-[380px] min-w-[640px] w-full select-none touch-auto sm:h-[480px] sm:min-w-0 xl:h-[540px]"
                onPointerMove={handlePointerMove}
                onPointerUp={() => setDraggingId(null)}
                onPointerLeave={() => setDraggingId(null)}
                role="img"
                aria-label="Interactive network graph of concepts and stakeholders in Letter 53"
              >
                <g transform={`translate(460 290) scale(${zoom}) translate(-460 -290)`}>
                  {edges.map((edge) => {
                    if (!visibleNodeIds.has(edge.source) || !visibleNodeIds.has(edge.target)) {
                      return null;
                    }
                    const p1 = positions[edge.source];
                    const p2 = positions[edge.target];
                    if (!p1 || !p2) return null;

                    const isHighlighted =
                      edge.source === selectedNode.id || edge.target === selectedNode.id;

                    return (
                      <line
                        key={edge.id}
                        x1={p1.x}
                        y1={p1.y}
                        x2={p2.x}
                        y2={p2.y}
                        stroke={isHighlighted ? '#1e3a8a' : '#cbd5e1'}
                        strokeWidth={isHighlighted ? 1.5 + edge.strength * 0.7 : 1}
                        strokeOpacity={isHighlighted ? 0.85 : 0.45}
                      />
                    );
                  })}

                  {visibleNodes.map((node) => {
                    const pos = positions[node.id];
                    if (!pos) return null;
                    const isSelected = node.id === selectedNode.id;
                    const isNeighbor = neighborIds.has(node.id);
                    const style = CATEGORY_COLORS[node.category];
                    const radius = 12 + (node.centrality / 100) * 10;

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${pos.x}, ${pos.y})`}
                        className="cursor-grab active:cursor-grabbing"
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          setDraggingId(node.id);
                          setSelectedNodeId(node.id);
                        }}
                        style={{
                          opacity: isNeighbor ? 1 : 0.35
                        }}
                      >
                        {isSelected && (
                          <circle
                            r={radius + 6}
                            fill="none"
                            stroke={style.stroke}
                            strokeWidth={2}
                            strokeDasharray="3 3"
                          />
                        )}
                        <circle
                          r={radius}
                          fill={isSelected ? style.fill : '#ffffff'}
                          stroke={style.stroke}
                          strokeWidth={2.5}
                        />
                        <text
                          y={radius + (isUrdu ? 22 : 16)}
                          textAnchor="middle"
                          className="font-semibold fill-zinc-900"
                          style={{
                            fontFamily: isUrdu ? 'var(--font-urdu)' : 'var(--font-ui)',
                            fontSize: isUrdu ? '12.5px' : '11px',
                            paintOrder: 'stroke',
                            stroke: '#faf9f6',
                            strokeWidth: '4px',
                            strokeLinejoin: 'round'
                          }}
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>

              <div
                className="flex items-center justify-between border-t px-4 py-2.5 text-xs"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                  direction: isUrdu ? 'rtl' : 'ltr'
                }}
              >
                <span>
                  {isUrdu
                    ? 'تفصیل دیکھنے کے لیے کسی بھی دائرے پر کلک کریں · ترتیب بدلنے کے لیے کھینچیں'
                    : 'Click any node to inspect links · Drag nodes to rearrange'}
                </span>
                <span className="font-mono-tabular">
                  {isUrdu ? `${visibleNodes.length} تصورات` : `${visibleNodes.length} nodes shown`}
                </span>
              </div>
            </div>
          </div>

          {/* Connection Inspector */}
          <div
            className="flex min-w-0 flex-col justify-between rounded-2xl border p-4 sm:p-6 lg:col-span-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span>
                  {isUrdu ? CATEGORY_COLORS[selectedNode.category].labelUr : CATEGORY_COLORS[selectedNode.category].labelEn}
                </span>
                <span className="font-mono-tabular">
                  {isUrdu ? `مرکزیت ${selectedNode.centrality}/100` : `Centrality ${selectedNode.centrality}/100`}
                </span>
              </div>

              <h2 className="font-display mt-2 text-2xl font-semibold">
                {selectedNode.label}
              </h2>

              <p className="mt-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {selectedNode.summary}
              </p>

              <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
                <h3 className="text-xs font-semibold text-zinc-500">
                  {isUrdu ? `مربوط اصول (${connectedEdges.length})` : `Connected Principles (${connectedEdges.length})`}
                </h3>
                <div className="mt-3 max-h-[300px] space-y-3 overflow-y-auto pe-1">
                  {connectedEdges.map((edge) => {
                    const otherId =
                      edge.source === selectedNode.id ? edge.target : edge.source;
                    const otherNode = nodes.find((n) => n.id === otherId);
                    if (!otherNode) return null;
                    return (
                      <div
                        key={edge.id}
                        className="rounded-xl border p-3.5"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-hairline)'
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedNodeId(otherNode.id)}
                            className="text-start text-sm font-semibold text-blue-900 hover:underline"
                          >
                            {otherNode.label}
                          </button>
                          <button
                            type="button"
                            onClick={() => onNavigateToSection(edge.sectionId)}
                            className="font-mono-tabular text-[11px] font-medium text-zinc-500 hover:text-blue-900 shrink-0"
                          >
                            {isUrdu ? edge.sectionId.replace('sec-', 'باب ') : edge.sectionId.replace('sec-', 'Sec ')}
                          </button>
                        </div>
                        <p className="mt-1 text-xs font-medium text-zinc-700">
                          {edge.relationship}
                        </p>
                        <p className="mt-1.5 text-xs italic" style={{ color: 'var(--text-muted)' }}>
                          {isUrdu ? `”${edge.quote}“` : `“${edge.quote}”`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isUrdu ? 'خط ۵۳ کے متعلقہ ابواب' : 'Primary Sections in Letter 53'}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedNode.sectionIds.map((sid) => {
                  const sec = sections.find((s) => s.id === sid);
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onNavigateToSection(sid)}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-blue-800 hover:text-blue-900"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <span className="font-mono-tabular">
                        {sec ? String(sec.order).padStart(2, '0') : sid}
                      </span>
                      <ArrowIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Interactive Hierarchical Philosophical Mind-Map */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            className="rounded-2xl border p-6 lg:col-span-8"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div>
                <h2 className="font-display text-xl font-semibold">
                  {isUrdu ? 'افکار و اصول کا انٹرایکٹو ذہنی نقشہ' : 'Interactive Idea & Principle Mind-Map'}
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {isUrdu
                    ? 'سات بنیادی ستونوں میں سے کسی کو بھی کھول کر ذیلی اصولوں اور روزمرہ عمل تک رسائی حاصل کریں۔'
                    : 'Expand any of the 7 core governance pillars to trace sub-principles down to daily action.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAllMindBranches(true)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-zinc-50 whitespace-nowrap"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{isUrdu ? 'سب کھولیں' : 'Expand All'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAllMindBranches(false)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-zinc-50 whitespace-nowrap"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <Minimize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{isUrdu ? 'سب بند کریں' : 'Collapse Pillars'}</span>
                </button>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setSelectedMindNodeId(mindMapRoot.id)}
                className={`w-full rounded-xl border p-4 text-start transition-colors ${
                  selectedMindNode.id === mindMapRoot.id
                    ? 'border-blue-900 bg-blue-50/70'
                    : 'hover:bg-zinc-50'
                }`}
                style={{ borderColor: selectedMindNode.id === mindMapRoot.id ? undefined : 'var(--border-hairline)' }}
              >
                <div className="text-xs font-medium text-blue-900">
                  {isUrdu ? 'بنیادی محور' : 'Root Axiom'}
                </div>
                <div className="font-display mt-0.5 text-xl font-semibold">
                  {mindMapRoot.title}
                </div>
                <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {mindMapRoot.subtitle}
                </p>
              </button>

              {/* 7 Pillars Branching */}
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {mindMapRoot.children?.map((pillar) => {
                  const isExpanded = !!expandedIds[pillar.id];
                  const isSelected = selectedMindNode.id === pillar.id;
                  const pStyle = PILLAR_STYLES[pillar.pillarColor];
                  const CollapsedChevron = isUrdu ? ChevronLeft : ChevronRight;

                  return (
                    <div
                      key={pillar.id}
                      className="rounded-xl border p-4 transition-colors"
                      style={{
                        borderColor: isSelected ? pStyle.border : 'var(--border-hairline)',
                        backgroundColor: isSelected ? pStyle.bg : 'var(--bg-canvas)'
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedMindNodeId(pillar.id)}
                          className="text-start focus-visible:outline-2 focus-visible:outline-blue-800"
                        >
                          <div
                            className="font-display text-base font-semibold"
                            style={{ color: pStyle.accent }}
                          >
                            {pillar.title}
                          </div>
                          <div className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                            {pillar.subtitle}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleMindBranch(pillar.id)}
                          aria-label={isExpanded ? `Collapse ${pillar.title}` : `Expand ${pillar.title}`}
                          aria-expanded={isExpanded}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-white hover:bg-zinc-50"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          {isExpanded ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <CollapsedChevron className="h-4 w-4" />
                          )}
                        </button>
                      </div>

                      {isExpanded && pillar.children && (
                        <div className="mt-3 space-y-2 border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
                          {pillar.children.map((leaf) => {
                            const leafSelected = selectedMindNode.id === leaf.id;
                            return (
                              <button
                                key={leaf.id}
                                type="button"
                                onClick={() => setSelectedMindNodeId(leaf.id)}
                                className={`w-full rounded-lg border px-3 py-2.5 text-start transition-colors ${
                                  leafSelected
                                    ? 'border-blue-900 bg-white font-semibold'
                                    : 'bg-white/80 hover:bg-white'
                                }`}
                                style={{
                                  borderColor: leafSelected ? pStyle.border : 'var(--border-hairline)'
                                }}
                              >
                                <div className="text-sm font-medium">{leaf.title}</div>
                                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                  {leaf.subtitle}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mind-Map Detail Inspector */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-6 lg:col-span-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)'
            }}
          >
            <div>
              <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isUrdu ? 'منتخب ذہنی شاخ' : 'Selected Mind-Map Node'}
              </div>
              <h3 className="font-display mt-2 text-2xl font-semibold">
                {selectedMindNode.title}
              </h3>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                {selectedMindNode.subtitle}
              </p>

              <div className="mt-6 space-y-4 border-t pt-5" style={{ borderColor: 'var(--border-hairline)' }}>
                <div>
                  <h4 className="text-xs font-semibold text-blue-900">
                    {isUrdu ? 'جدید دور میں اطلاق' : 'Modern Context Translation'}
                  </h4>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {selectedMindNode.modernTakeaway}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-emerald-800">
                    {isUrdu ? 'روزمرہ عملی عادت' : 'Daily Routine Action'}
                  </h4>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {selectedMindNode.dailyHabit}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {isUrdu ? 'خط ۵۳ کے مستند ابواب' : 'Grounded in Letter 53 Sections'}
              </div>
              <div className="mt-2.5 space-y-2">
                {selectedMindNode.sectionIds.map((sid) => {
                  const sec = sections.find((s) => s.id === sid);
                  if (!sec) return null;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => onNavigateToSection(sid)}
                      className="flex w-full items-center justify-between rounded-lg border px-3 py-2 text-start text-xs font-medium transition-colors hover:border-blue-800 hover:text-blue-900"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <span className="pe-2">
                        {String(sec.order).padStart(2, '0')}. {sec.title}
                      </span>
                      <ArrowIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
