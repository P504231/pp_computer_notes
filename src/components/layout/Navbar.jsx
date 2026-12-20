import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  Network,
  ClipboardCheck,
  CalendarPlus,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react';

export default function Navbar({
  dueCount,
  todayStr,
  dayOffset,
  onAdvanceDay,
  onResetDay,
  validation,
  onOpenValidator,
  isDark,
  onToggleTheme,
}) {
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Notes Hub', icon: BookOpen },
    { to: '/revision', label: 'Revision', icon: Brain, badge: dueCount },
    { to: '/knowledge-map', label: 'Knowledge Map', icon: Network },
    { to: '/practice', label: 'Practice MCQs', icon: ClipboardCheck },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center font-extrabold shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            CS
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-slate-900 dark:text-white leading-tight text-sm tracking-tight">
              SSC CGL Computer Mains
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Spaced Repetition • Knowledge Graph
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-1.5">
          <nav className="flex items-center gap-1 overflow-x-auto">
            {navItems.map(({ to, label, icon: Icon, badge }) => {
              const active =
                to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    active
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 shadow-sm shadow-indigo-500/5'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                  {badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-rose-500 text-white leading-none">
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Subtle Secret Video Link beside Navbar items */}
          <div className="relative group shrink-0">
            <a
              href="https://www.youtube.com/watch?v=3cBC4Pwwe1I"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Click if you feel lost or depressed or too much happy"
              className="flex items-center justify-center w-8 h-8 rounded-full text-slate-400/70 dark:text-slate-500/70 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </a>
            <div className="pointer-events-none opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full mt-2 w-60 px-3 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-medium text-center shadow-xl border border-slate-700/80 z-50">
              Click if you feel lost or depressed or too much happy
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
            title="Simulated Study Date (for testing spaced repetition)"
          >
            <span>{todayStr}</span>
            {dayOffset > 0 && (
              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">(+{dayOffset}d)</span>
            )}
          </div>
          <button
            onClick={onAdvanceDay}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-colors"
            title="Advance simulated date by 1 day to test spaced repetition schedules"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">+1 Day</span>
          </button>
          {dayOffset > 0 && (
            <button
              onClick={onResetDay}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
              title="Reset simulated date to today"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200/70 dark:border-slate-700 transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Dark or Light Mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={onOpenValidator}
            className={`p-2 rounded-lg border transition-colors ${
              validation.isValid
                ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/60'
                : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400'
            }`}
            title="Knowledge Graph Link & Integrity Validator"
          >
            {validation.isValid ? (
              <ShieldCheck className="w-4 h-4" />
            ) : (
              <AlertTriangle className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
