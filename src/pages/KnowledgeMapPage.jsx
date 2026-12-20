import React from 'react';
import KnowledgeGraph from '../components/knowledge/KnowledgeGraph';

export default function KnowledgeMapPage({ graphData }) {
  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Interactive Knowledge Map</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Drag to pan, zoom in/out, search concepts, and click any node to inspect its connected Computer Science topics.
        </p>
      </div>
      <KnowledgeGraph graphData={graphData} />
    </div>
  );
}
