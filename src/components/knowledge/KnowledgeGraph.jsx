import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ZoomIn, ZoomOut, RotateCcw, Search, ExternalLink } from 'lucide-react';

export default function KnowledgeGraph({ graphData }) {
  const [zoom, setZoom] = useState(0.85);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');

  const nodeMap = useMemo(
    () => Object.fromEntries(graphData.nodes.map((n) => [n.id, n])),
    [graphData.nodes]
  );

  const connectedIds = useMemo(() => {
    if (!selectedId) return new Set();
    const set = new Set([selectedId]);
    graphData.edges.forEach((e) => {
      if (e.source === selectedId) set.add(e.target);
      if (e.target === selectedId) set.add(e.source);
    });
    return set;
  }, [selectedId, graphData.edges]);

  const searchMatches = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return new Set();
    return new Set(
      graphData.nodes
        .filter((n) => n.label.toLowerCase().includes(q))
        .map((n) => n.id)
    );
  }, [search, graphData.nodes]);

  const selectedNode = selectedId ? nodeMap[selectedId] : null;

  const handleMouseDown = (e) => {
    if (e.target.closest('g[data-node]')) return;
    setDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setDragging(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chapters or topics..."
              className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.15).toFixed(2)))}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setZoom(0.85);
                setPan({ x: 0, y: 0 });
                setSelectedId(null);
              }}
              className="p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              title="Reset View"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          className="relative h-[580px] bg-slate-950 cursor-grab active:cursor-grabbing select-none overflow-hidden"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <svg className="w-full h-full" viewBox="0 0 1120 760">
            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
              {graphData.edges.map((edge) => {
                const src = nodeMap[edge.source];
                const tgt = nodeMap[edge.target];
                if (!src || !tgt) return null;

                const isHighlighted =
                  selectedId && (edge.source === selectedId || edge.target === selectedId);
                const dimmed = selectedId && !isHighlighted;

                return (
                  <line
                    key={edge.id}
                    x1={src.x}
                    y1={src.y}
                    x2={tgt.x}
                    y2={tgt.y}
                    stroke={
                      edge.kind === 'prerequisite'
                        ? '#f59e0b'
                        : edge.kind === 'contains'
                        ? '#475569'
                        : '#818cf8'
                    }
                    strokeWidth={isHighlighted ? 2.5 : edge.kind === 'contains' ? 1.5 : 1}
                    strokeDasharray={edge.kind === 'related' ? '4 4' : undefined}
                    opacity={dimmed ? 0.12 : isHighlighted ? 0.95 : 0.45}
                  />
                );
              })}

              {graphData.nodes.map((node) => {
                const isSelected = node.id === selectedId;
                const isConnected = connectedIds.has(node.id);
                const isSearchHit = searchMatches.has(node.id);
                const dimmed =
                  (selectedId && !isConnected) ||
                  (searchMatches.size > 0 && !isSearchHit);

                const radius = node.type === 'chapter' ? 22 : 13;

                return (
                  <g
                    key={node.id}
                    data-node="true"
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedId(node.id)}
                    className="cursor-pointer"
                    opacity={dimmed ? 0.2 : 1}
                  >
                    {(isSelected || isSearchHit) && (
                      <circle
                        r={radius + 6}
                        fill="none"
                        stroke={isSearchHit ? '#facc15' : '#ffffff'}
                        strokeWidth={2.5}
                      />
                    )}
                    <circle
                      r={radius}
                      fill={node.type === 'chapter' ? node.color : '#1e293b'}
                      stroke={node.color}
                      strokeWidth={node.type === 'chapter' ? 3 : 2.5}
                    />
                    <text
                      y={node.type === 'chapter' ? 4 : radius + 14}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize={node.type === 'chapter' ? 10 : 9.5}
                      fontWeight={node.type === 'chapter' ? '700' : '500'}
                    >
                      {node.shortLabel}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 bg-slate-900/90 text-slate-200 px-3 py-1.5 rounded-lg text-[11px] border border-slate-700">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" /> Chapter
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-800 border-2 border-indigo-400 inline-block" /> Topic
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-amber-400 inline-block" /> Prerequisite
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 border-t border-dashed border-indigo-400 inline-block" /> Related
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3">
          Node Inspector
        </h3>
        {!selectedNode ? (
          <div className="text-sm text-slate-500 dark:text-slate-400 my-auto text-center py-10">
            Click any <strong>Chapter</strong> or <strong>Topic</strong> node in the graph to highlight its connections and view details.
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <span
                className="inline-block text-[11px] font-bold uppercase px-2 py-0.5 rounded-full text-white mb-2"
                style={{ backgroundColor: selectedNode.color }}
              >
                {selectedNode.type}
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">{selectedNode.label}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {selectedNode.data.summary || selectedNode.data.description}
              </p>
            </div>

            {selectedNode.type === 'topic' && (
              <Link
                to={`/topic/${selectedNode.id}`}
                className="inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
              >
                <span>Open Topic Notes</span>
                <ExternalLink className="w-4 h-4" />
              </Link>
            )}

            <div>
              <div className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 mb-2">
                Connected Nodes ({connectedIds.size - 1})
              </div>
              <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                {[...connectedIds]
                  .filter((id) => id !== selectedNode.id)
                  .map((id) => {
                    const n = nodeMap[id];
                    if (!n) return null;
                    return (
                      <button
                        key={id}
                        onClick={() => setSelectedId(id)}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-50 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
                      >
                        {n.label}
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
