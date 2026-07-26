import React, { useState, useEffect, useRef } from 'react';
import { BREATHING_EXERCISES } from '../data/mindset';
import { BreathingPattern } from '../types';
import { playZenChime } from '../utils/audio';
import { addBreathingMinutes } from '../utils/storage';
import confetti from 'canvas-confetti';
import { Play, Pause, RotateCcw, Volume2, VolumeX, CheckCircle2, Info, Sparkles } from 'lucide-react';

interface BreathingExerciseProps {
  onCompleteSession: () => void;
}

export const BreathingExercise: React.FC<BreathingExerciseProps> = ({ onCompleteSession }) => {
  const [selectedPattern, setSelectedPattern] = useState<BreathingPattern>('box');
  const [targetDurationMins, setTargetDurationMins] = useState<number>(2);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);

  // Phase management
  const [phase, setPhase] = useState<'inhale' | 'holdIn' | 'exhale' | 'holdOut'>('inhale');
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState<number>(4);
  const [totalSecondsElapsed, setTotalSecondsElapsed] = useState<number>(0);
  const [completedCycles, setCompletedCycles] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const activeExercise = BREATHING_EXERCISES.find((e) => e.id === selectedPattern) || BREATHING_EXERCISES[0];
  const targetTotalSeconds = targetDurationMins * 60;

  // Refs for timer loop
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Reset exercise when pattern changes
  useEffect(() => {
    setIsRunning(false);
    setIsFinished(false);
    setPhase('inhale');
    setPhaseSecondsLeft(activeExercise.inhale);
    setTotalSecondsElapsed(0);
    setCompletedCycles(0);
  }, [selectedPattern]);

  // Main breathing phase step engine
  useEffect(() => {
    if (!isRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTotalSecondsElapsed((prev) => {
        const nextTotal = prev + 1;
        if (nextTotal >= targetTotalSeconds) {
          // Finished session!
          finishSession();
          return targetTotalSeconds;
        }
        return nextTotal;
      });

      setPhaseSecondsLeft((prev) => {
        if (prev > 1) {
          return prev - 1;
        }

        // Phase finished, transition to next phase
        let nextPhase: 'inhale' | 'holdIn' | 'exhale' | 'holdOut' = 'inhale';
        let nextDuration = 4;

        if (phase === 'inhale') {
          if (activeExercise.holdIn > 0) {
            nextPhase = 'holdIn';
            nextDuration = activeExercise.holdIn;
          } else {
            nextPhase = 'exhale';
            nextDuration = activeExercise.exhale;
          }
        } else if (phase === 'holdIn') {
          nextPhase = 'exhale';
          nextDuration = activeExercise.exhale;
        } else if (phase === 'exhale') {
          if (activeExercise.holdOut > 0) {
            nextPhase = 'holdOut';
            nextDuration = activeExercise.holdOut;
          } else {
            nextPhase = 'inhale';
            nextDuration = activeExercise.inhale;
            setCompletedCycles((c) => c + 1);
          }
        } else if (phase === 'holdOut') {
          nextPhase = 'inhale';
          nextDuration = activeExercise.inhale;
          setCompletedCycles((c) => c + 1);
        }

        setPhase(nextPhase);

        // Sound chime cue on phase transition
        if (audioEnabled) {
          if (nextPhase === 'inhale') playZenChime(432, 2.0);
          else if (nextPhase === 'exhale') playZenChime(324, 2.0);
          else playZenChime(528, 1.5);
        }

        return nextDuration;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, phase, activeExercise, targetTotalSeconds, audioEnabled]);

  const finishSession = () => {
    setIsRunning(false);
    setIsFinished(true);
    addBreathingMinutes(targetDurationMins);
    onCompleteSession();
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  const handleStartPause = () => {
    if (isFinished) {
      setIsFinished(false);
      setTotalSecondsElapsed(0);
      setCompletedCycles(0);
      setPhase('inhale');
      setPhaseSecondsLeft(activeExercise.inhale);
    }
    if (!isRunning && audioEnabled) {
      playZenChime(432, 2.0);
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsFinished(false);
    setTotalSecondsElapsed(0);
    setCompletedCycles(0);
    setPhase('inhale');
    setPhaseSecondsLeft(activeExercise.inhale);
  };

  // Compute visual scale for expanding/contracting circle
  const getPhaseScale = () => {
    if (phase === 'inhale') return 'scale-110 sm:scale-125';
    if (phase === 'holdIn') return 'scale-110 sm:scale-125';
    if (phase === 'exhale') return 'scale-85 sm:scale-90';
    return 'scale-85 sm:scale-90';
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In Slow...';
      case 'holdIn': return 'Hold Breath...';
      case 'exhale': return 'Exhale Fully...';
      case 'holdOut': return 'Rest & Pause...';
    }
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'inhale': return 'Expand your abdomen naturally';
      case 'holdIn': return 'Relax shoulders and stay still';
      case 'exhale': return 'Release all air through mouth or nose';
      case 'holdOut': return 'Remain calm before next breath';
    }
  };

  const progressPercent = Math.min(100, Math.round((totalSecondsElapsed / targetTotalSeconds) * 100));

  return (
    <div className="space-y-6" id="breathing-exercise-container">
      {/* Pattern Selector Pills */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Select Guided Breathing Pattern
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BREATHING_EXERCISES.map((ex) => {
            const isSelected = selectedPattern === ex.id;
            return (
              <button
                key={ex.id}
                onClick={() => setSelectedPattern(ex.id)}
                id={`pattern-btn-${ex.id}`}
                className={`text-left p-3.5 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? 'border-teal-600 bg-teal-50/70 shadow-xs ring-2 ring-teal-600/20'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900">{ex.name}</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {ex.inhale}-{ex.holdIn}-{ex.exhale}-{ex.holdOut}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {ex.benefits}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Breathing Stage */}
      <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-teal-900/50 flex flex-col items-center justify-center relative overflow-hidden min-h-[420px]">
        {/* Background glow ring */}
        <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        {/* Top Controls: Session Length & Audio Toggle */}
        <div className="w-full flex items-center justify-between mb-6 z-10">
          {/* Duration Selector */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
            {[1, 2, 3, 5].map((mins) => (
              <button
                key={mins}
                onClick={() => {
                  setTargetDurationMins(mins);
                  handleReset();
                }}
                disabled={isRunning}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  targetDurationMins === mins
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mins} min
              </button>
            ))}
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            title={audioEnabled ? 'Chime sound on' : 'Chime sound muted'}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4 text-teal-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>
        </div>

        {/* Breathing Visualizer Sphere */}
        <div className="relative my-6 flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
          {/* Outer Ring */}
          <div className={`absolute inset-0 rounded-full border-2 border-teal-500/20 transition-all duration-1000 ${isRunning ? 'animate-pulse-aura' : ''}`} />

          {/* Animated Expanding/Contracting Circle */}
          <div
            className={`w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-gradient-to-tr ${activeExercise.color} opacity-90 shadow-2xl shadow-teal-500/30 flex flex-col items-center justify-center transition-all duration-1000 ease-in-out transform ${
              isRunning ? getPhaseScale() : 'scale-100'
            }`}
          >
            <div className="text-center text-white px-4">
              <span className="block text-4xl sm:text-5xl font-extrabold tracking-tight font-mono drop-shadow-md">
                {phaseSecondsLeft}s
              </span>
              <span className="block text-xs sm:text-sm font-semibold tracking-wider uppercase mt-1 text-teal-100">
                {isRunning ? getPhaseText() : 'Ready'}
              </span>
            </div>
          </div>
        </div>

        {/* Instructions & Phase Details */}
        <div className="text-center z-10 max-w-sm">
          <p className="text-sm font-medium text-teal-200/90 h-6">
            {isRunning ? getPhaseInstruction() : 'Press start to begin your breathing session'}
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-slate-400 mt-2 font-mono">
            <span>Cycle: {completedCycles}</span>
            <span>•</span>
            <span>Elapsed: {Math.floor(totalSecondsElapsed / 60)}m {totalSecondsElapsed % 60}s</span>
          </div>
        </div>

        {/* Session Progress Bar */}
        <div className="w-full max-w-md bg-slate-800/80 rounded-full h-1.5 mt-6 border border-slate-700/50 overflow-hidden">
          <div
            className="bg-teal-500 h-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Play/Pause Controls */}
        <div className="flex items-center gap-4 mt-6 z-10">
          <button
            onClick={handleStartPause}
            id="breathing-start-btn"
            className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/25 transition-all transform active:scale-95"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5 fill-slate-950" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-slate-950" />
                <span>{totalSecondsElapsed > 0 ? 'Resume' : 'Start Session'}</span>
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            id="breathing-reset-btn"
            className="p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            title="Reset exercise"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Completion Banner */}
        {isFinished && (
          <div className="mt-6 p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-center flex items-center gap-3 animate-fade-in z-20">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div className="text-left text-xs">
              <span className="font-bold text-sm block text-emerald-100">Mind Reset Complete!</span>
              <span>You completed {targetDurationMins} minute(s) of {activeExercise.name}. Great job resetting your mind.</span>
            </div>
          </div>
        )}
      </div>

      {/* Benefits Card */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 flex items-start gap-3">
        <Info className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 leading-relaxed">
          <span className="font-bold text-slate-900 block text-sm mb-1">
            Why {activeExercise.name} Works:
          </span>
          {activeExercise.benefits} Controlled rhythmic breathing directly signals the vagus nerve to slow down racing heart rate, decrease systemic stress hormones, and induce mental clarity.
        </div>
      </div>
    </div>
  );
};
