import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, ExternalLink, Brain } from 'lucide-react';
import { TOPIC_MAP } from '../data/knowledgeRegistry';

export default function PracticePage({ questions, onAttempt }) {
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [answers, setAnswers] = useState({});

  const visibleQuestions =
    selectedTopic === 'all'
      ? questions
      : questions.filter((q) => q.topicId === selectedTopic);

  const handleSelect = (q, idx) => {
    if (answers[q.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
    onAttempt(q, idx === q.correctIndex);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Topic-Linked Practice Bank</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Any missed question is <strong>automatically converted into a scheduled revision card</strong> in your Spaced Repetition Dashboard.
          </p>
        </div>

        <select
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          <option value="all">All Topics ({questions.length} MCQs)</option>
          {Object.values(TOPIC_MAP).map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {visibleQuestions.map((q, qIdx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          const topic = TOPIC_MAP[q.topicId];

          return (
            <div key={q.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  Q{qIdx + 1} • {topic?.title} <span className="text-slate-400">({q.subtopic})</span>
                </div>
                <Link
                  to={`/topic/${q.topicId}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  <span>Read Notes</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">{q.question}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, idx) => {
                  let cls =
                    'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 hover:border-indigo-300 text-slate-800 dark:text-slate-200';
                  if (answered) {
                    if (idx === q.correctIndex) {
                      cls = 'border-emerald-400 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (idx === picked) {
                      cls = 'border-rose-400 dark:border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200 font-semibold';
                    } else {
                      cls = 'border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-600';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      disabled={answered}
                      onClick={() => handleSelect(q, idx)}
                      className={`text-left px-4 py-2.5 rounded-xl border text-sm transition-colors ${cls}`}
                    >
                      <span className="font-mono text-xs mr-2 opacity-70">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`mt-4 p-3.5 rounded-xl text-sm border ${
                    isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>Correct!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                        <span>Incorrect — Added to your Revision Queue!</span>
                        <Link
                          to="/revision"
                          className="ml-auto inline-flex items-center gap-1 text-xs underline"
                        >
                          <Brain className="w-3.5 h-3.5" /> Go to Revision
                        </Link>
                      </>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
