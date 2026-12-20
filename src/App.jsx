import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { X, ShieldCheck, AlertTriangle } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import TopicPage from './pages/TopicPage';
import RevisionPage from './pages/RevisionPage';
import KnowledgeMapPage from './pages/KnowledgeMapPage';
import PracticePage from './pages/PracticePage';
import { useKnowledgeGraph } from './hooks/useKnowledgeGraph';
import { useRevisionStore } from './hooks/useRevisionStore';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const kg = useKnowledgeGraph();
  const revision = useRevisionStore();
  const { isDark, toggleTheme } = useTheme();
  const [showValidator, setShowValidator] = useState(false);

  const dueCount = revision.dueToday.length + revision.overdue.length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        dueCount={dueCount}
        todayStr={revision.todayStr}
        dayOffset={revision.dayOffset}
        onAdvanceDay={revision.advanceDay}
        onResetDay={revision.resetDay}
        validation={kg.validation}
        onOpenValidator={() => setShowValidator(true)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                chapters={kg.chapters}
                topics={kg.topics}
                completedTopics={revision.completedTopics}
                dueCount={dueCount}
              />
            }
          />
          <Route path="/topic/:topicId" element={<TopicPage revision={revision} />} />
          <Route path="/revision" element={<RevisionPage revision={revision} />} />
          <Route path="/knowledge-map" element={<KnowledgeMapPage graphData={kg.graphData} />} />
          <Route
            path="/practice"
            element={
              <PracticePage
                questions={kg.questions}
                onAttempt={revision.recordQuestionAttempt}
              />
            }
          />
        </Routes>
      </main>

      {showValidator && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                {kg.validation.isValid ? (
                  <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                )}
                <span>Knowledge Graph Integrity Report</span>
              </div>
              <button
                onClick={() => setShowValidator(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-center">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-lg font-bold text-slate-900 dark:text-white">{kg.validation.stats.chapters}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Chapters</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-lg font-bold text-slate-900 dark:text-white">{kg.validation.stats.topics}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Topics</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-lg font-bold text-slate-900 dark:text-white">{kg.validation.stats.questions}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Questions</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="text-lg font-bold text-slate-900 dark:text-white">{kg.validation.stats.relationships}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Links</div>
              </div>
            </div>

            {kg.validation.isValid ? (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200 text-sm">
                All topic IDs, question references, internal routes, and prerequisite chains passed validation with zero errors or circular dependencies.
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto text-xs">
                {kg.validation.errors.map((e, i) => (
                  <div key={i} className="p-2 rounded-lg bg-rose-50 dark:bg-rose-500/15 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-500/30">
                    ERROR: {e}
                  </div>
                ))}
                {kg.validation.warnings.map((w, i) => (
                  <div key={i} className="p-2 rounded-lg bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-500/30">
                    WARNING: {w}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
