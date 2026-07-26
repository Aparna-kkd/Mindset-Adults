import React, { useState } from 'react';
import { DAILY_QUOTES } from '../data/mindset';
import { Quote, RefreshCw, Sparkles } from 'lucide-react';

export const DailyQuoteCard: React.FC = () => {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % DAILY_QUOTES.length);
  };

  const current = DAILY_QUOTES[index];

  return (
    <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-5 sm:p-6 shadow-md relative overflow-hidden my-4 border border-teal-800/40" id="daily-quote-card">
      <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2 text-teal-300/90 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-teal-400" />
          <span>Daily Mindful Perspective • {current.category}</span>
        </div>

        <button
          onClick={handleNext}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors text-xs flex items-center gap-1.5"
          id="quote-refresh-btn"
          title="New Mindful Thought"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>

      <div className="mt-3 flex items-start gap-3">
        <Quote className="w-6 h-6 text-teal-400/80 shrink-0 mt-1 rotate-180" />
        <div>
          <p className="font-serif-display text-base sm:text-lg italic text-slate-100 leading-relaxed">
            "{current.quote}"
          </p>
          <p className="mt-2 text-xs font-medium text-teal-300">
            — {current.author}
          </p>
        </div>
      </div>
    </div>
  );
};
