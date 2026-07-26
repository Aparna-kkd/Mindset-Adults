import React, { useState } from 'react';
import { MoodEntry } from '../types';
import { getStoredMoodLogs, saveMoodLog } from '../utils/storage';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Heart, Smile, Frown, Meh, Sparkles, Plus, Calendar, TrendingUp } from 'lucide-react';

interface MoodJournalProps {
  onCompleteSession: () => void;
}

export const MoodJournal: React.FC<MoodJournalProps> = ({ onCompleteSession }) => {
  const [logs, setLogs] = useState<MoodEntry[]>(getStoredMoodLogs());
  const [showForm, setShowForm] = useState<boolean>(false);

  // Form State
  const [moodRating, setMoodRating] = useState<number>(4);
  const [energyLevel, setEnergyLevel] = useState<number>(3);
  const [clarityScore, setClarityScore] = useState<number>(4);
  const [gratitude, setGratitude] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = saveMoodLog({
      moodRating,
      energyLevel,
      clarityScore,
      tags: [],
      notes: notes.trim(),
      gratitude: gratitude.trim()
    });

    setLogs([entry, ...logs]);
    setShowForm(false);
    setGratitude('');
    setNotes('');
    onCompleteSession();
  };

  // Recharts Chart Data
  const chartData = logs.slice().reverse().map((log) => {
    const d = new Date(log.timestamp);
    return {
      date: `${d.getMonth() + 1}/${d.getDate()}`,
      Clarity: log.clarityScore,
      Mood: log.moodRating,
      Energy: log.energyLevel
    };
  });

  return (
    <div className="space-y-6" id="mood-journal-container">
      {/* Top Banner & Check-In Action */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block">
              Emotional Intelligence & Reflection
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mt-0.5">
              Daily Mood & Clarity Tracker
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Log your daily mental clarity, energy state, and gratitude reflections.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs transition-all"
            id="log-mood-toggle-btn"
          >
            <Plus className="w-4 h-4" />
            <span>Log Today's Mood</span>
          </button>
        </div>

        {/* Check-In Form */}
        {showForm && (
          <form onSubmit={handleSave} className="mt-6 space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            {/* Mood Rating */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                How is your emotional state right now? (1 = Overwhelmed, 5 = Serene)
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setMoodRating(val)}
                    className={`flex-1 py-3 rounded-xl border text-xs font-bold transition-all ${
                      moodRating === val
                        ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {val === 1 && '😫 Overwhelmed'}
                    {val === 2 && '😔 Low'}
                    {val === 3 && '😐 Neutral'}
                    {val === 4 && '😊 Calm'}
                    {val === 5 && '✨ Serene'}
                  </button>
                ))}
              </div>
            </div>

            {/* Gratitude Prompt */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                One small thing you are grateful for today:
              </label>
              <input
                type="text"
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value)}
                placeholder="e.g., Warm morning tea, quiet sunshine, helpful friend..."
                className="w-full p-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
              />
            </div>

            {/* Reflection Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Reflection Notes (Optional):
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write any thoughts, triggers, or insights from your day..."
                rows={2}
                className="w-full p-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 resize-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-200 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs"
              >
                Save Entry
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Analytics Chart */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-teal-600" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Clarity & Mood Trend
            </h3>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="clarityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis domain={[1, 5]} stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="Clarity" stroke="#0d9488" strokeWidth={2} fillOpacity={1} fill="url(#clarityGrad)" />
                <Area type="monotone" dataKey="Mood" stroke="#6366f1" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* History Log List */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
          Past Reflections ({logs.length})
        </h3>

        {logs.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-8">
            No mood logs yet. Click "Log Today's Mood" above to start tracking.
          </p>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-slate-900">
                    {new Date(log.timestamp).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 font-semibold">
                    Clarity Score: {log.clarityScore}/5
                  </span>
                </div>
                {log.gratitude && (
                  <p className="text-xs text-slate-700 italic">
                    Grateful for: "{log.gratitude}"
                  </p>
                )}
                {log.notes && (
                  <p className="text-xs text-slate-600 mt-1">
                    {log.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
