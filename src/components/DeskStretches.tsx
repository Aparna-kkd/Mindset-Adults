import React, { useState, useEffect } from 'react';
import { STRETCH_ROUTINES } from '../data/mindset';
import { StretchRoutine } from '../types';
import { incrementResetsCompleted } from '../utils/storage';
import { playZenChime } from '../utils/audio';
import { Activity, Play, Pause, RotateCcw, CheckCircle2, UserCheck, RotateCw, Hand, Eye } from 'lucide-react';

interface DeskStretchesProps {
  onCompleteSession: () => void;
}

export const DeskStretches: React.FC<DeskStretchesProps> = ({ onCompleteSession }) => {
  const [selectedRoutine, setSelectedRoutine] = useState<StretchRoutine>(STRETCH_ROUTINES[0]);
  const [secondsLeft, setSecondsLeft] = useState<number>(selectedRoutine.durationSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    setSecondsLeft(selectedRoutine.durationSeconds);
    setIsRunning(false);
    setIsCompleted(false);
  }, [selectedRoutine]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          setIsCompleted(true);
          playZenChime(432, 2.5);
          incrementResetsCompleted();
          onCompleteSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, selectedRoutine]);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'UserCheck': return <UserCheck className="w-5 h-5" />;
      case 'RotateCw': return <RotateCw className="w-5 h-5" />;
      case 'Hand': return <Hand className="w-5 h-5" />;
      case 'Eye': return <Eye className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6" id="desk-stretches-container">
      {/* Cards List */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block mb-1">
          Ergonomic Micro-Breaks
        </span>
        <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-6">
          Physical Body Decompression
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {STRETCH_ROUTINES.map((routine) => {
            const isSelected = selectedRoutine.id === routine.id;
            return (
              <button
                key={routine.id}
                onClick={() => setSelectedRoutine(routine)}
                className={`p-4 rounded-2xl border text-left transition-all ${
                  isSelected
                    ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-600/20 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className={`p-2.5 rounded-xl w-fit mb-3 ${isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  {renderIcon(routine.iconName)}
                </div>
                <span className="font-bold text-sm text-slate-900 block">{routine.title}</span>
                <span className="text-[10px] font-semibold text-slate-500 block mt-1">
                  {routine.targetArea} • {routine.durationSeconds}s
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Routine Stage */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-xl font-bold font-serif-display text-slate-900">
              {selectedRoutine.title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Target: {selectedRoutine.targetArea}
            </p>
          </div>

          {/* Timer Circle */}
          <div className="flex items-center gap-4">
            <span className="font-mono font-extrabold text-3xl text-teal-700">
              {secondsLeft}s
            </span>
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isRunning ? 'Pause' : 'Start Stretch'}</span>
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            Step-By-Step Guidance:
          </label>
          {selectedRoutine.instructions.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
              <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>

        {isCompleted && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <span className="text-xs font-semibold">
              Stretch completed! Your muscles and nervous system thank you.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
