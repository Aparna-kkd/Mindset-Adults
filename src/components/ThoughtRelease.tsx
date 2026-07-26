import React, { useState } from 'react';
import { ThoughtItem } from '../types';
import { getStoredThoughts, saveThought, releaseThought } from '../utils/storage';
import { playZenChime } from '../utils/audio';
import { Sparkles, Trash2, Send, Flame, CheckCircle2, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ThoughtReleaseProps {
  onCompleteSession: () => void;
}

export const ThoughtRelease: React.FC<ThoughtReleaseProps> = ({ onCompleteSession }) => {
  const [thoughtText, setThoughtText] = useState('');
  const [thoughts, setThoughts] = useState<ThoughtItem[]>(getStoredThoughts());
  const [releaseMode, setReleaseMode] = useState<'particles' | 'shred' | 'burn'>('particles');
  const [animatingId, setAnimatingId] = useState<string | null>(null);

  const handleAddAndRelease = (e: React.FormEvent) => {
    e.preventDefault();
    if (!thoughtText.trim()) return;

    const item = saveThought(thoughtText.trim());
    setThoughtText('');
    setThoughts([item, ...thoughts]);

    // Animate release immediately
    executeRelease(item.id);
  };

  const executeRelease = (id: string) => {
    setAnimatingId(id);
    playZenChime(528, 2.5);

    setTimeout(() => {
      releaseThought(id);
      setThoughts(getStoredThoughts());
      setAnimatingId(null);
      onCompleteSession();

      try {
        confetti({
          particleCount: 40,
          spread: 70,
          origin: { y: 0.5 },
          colors: ['#0d9488', '#38bdf8', '#a855f7']
        });
      } catch {}
    }, 1200);
  };

  return (
    <div className="space-y-6" id="thought-release-container">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block">
          Cognitive Catharsis & Unclutter
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mt-0.5">
          Mind Dump & Thought Dissolver
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Type out swirling anxieties, nagging worries, or intrusive thoughts, then symbolically dissolve them into light.
        </p>

        {/* Input Form */}
        <form onSubmit={handleAddAndRelease} className="mt-6 space-y-4">
          <div>
            <textarea
              value={thoughtText}
              onChange={(e) => setThoughtText(e.target.value)}
              placeholder="What is weighing on your mind right now? Write it down freely without judgment..."
              rows={3}
              className="w-full p-4 rounded-2xl border border-slate-200 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 text-sm text-slate-800 placeholder-slate-400 outline-none resize-none"
              id="thought-input-textarea"
            />
          </div>

          {/* Release Effect Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setReleaseMode('particles')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  releaseMode === 'particles' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Sparkle Particles
              </button>
              <button
                type="button"
                onClick={() => setReleaseMode('burn')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  releaseMode === 'burn' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Gentle Flame
              </button>
              <button
                type="button"
                onClick={() => setReleaseMode('shred')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  releaseMode === 'shred' ? 'bg-white text-rose-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Paper Shred
              </button>
            </div>

            <button
              type="submit"
              disabled={!thoughtText.trim()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-sm transition-all disabled:opacity-50"
              id="release-thought-submit-btn"
            >
              <Sparkles className="w-4 h-4" />
              <span>Release & Dissolve Thought</span>
            </button>
          </div>
        </form>
      </div>

      {/* Thought List / Released Badges */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
          Released Thoughts ({thoughts.filter(t => t.released).length})
        </h3>

        {thoughts.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-xs">Your mind dump is empty. Type a thought above whenever you need clarity.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {thoughts.map((item) => {
              const isAnimating = animatingId === item.id;

              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all duration-700 relative overflow-hidden ${
                    isAnimating
                      ? 'scale-95 opacity-0 bg-teal-200 border-teal-400 filter blur-xs'
                      : item.released
                      ? 'bg-slate-50/80 border-slate-200/80 text-slate-500'
                      : 'bg-teal-50/50 border-teal-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className={`text-sm ${item.released ? 'line-through italic opacity-75' : 'font-medium'}`}>
                      "{item.text}"
                    </p>

                    {item.released ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Released
                      </span>
                    ) : (
                      <button
                        onClick={() => executeRelease(item.id)}
                        className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors shrink-0"
                      >
                        Release Now
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
