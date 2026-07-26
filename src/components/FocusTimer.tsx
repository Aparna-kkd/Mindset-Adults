import React, { useState, useEffect, useRef } from 'react';
import { playZenChime } from '../utils/audio';
import { addFocusMinutes } from '../utils/storage';
import confetti from 'canvas-confetti';
import { Play, Pause, RotateCcw, Maximize2, Minimize2, CheckCircle2, Coffee, Target } from 'lucide-react';

interface FocusTimerProps {
  onCompleteSession: () => void;
}

export const FocusTimer: React.FC<FocusTimerProps> = ({ onCompleteSession }) => {
  const [mode, setMode] = useState<'focus' | 'shortBreak' | 'longBreak'>('focus');
  const [focusMins, setFocusMins] = useState<number>(25);
  const [shortBreakMins, setShortBreakMins] = useState<number>(5);
  const [longBreakMins, setLongBreakMins] = useState<number>(15);

  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isZenMode, setIsZenMode] = useState<boolean>(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getTargetMinutes = () => {
    if (mode === 'focus') return focusMins;
    if (mode === 'shortBreak') return shortBreakMins;
    return longBreakMins;
  };

  useEffect(() => {
    setSecondsLeft(getTargetMinutes() * 60);
    setIsRunning(false);
  }, [mode, focusMins, shortBreakMins, longBreakMins]);

  useEffect(() => {
    if (!isRunning) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          setIsRunning(false);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleFinish = () => {
    playZenChime(528, 3.0);
    if (mode === 'focus') {
      addFocusMinutes(focusMins);
    }
    onCompleteSession();
    try {
      confetti({ particleCount: 60, spread: 60 });
    } catch {}
  };

  const handleStartPause = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(getTargetMinutes() * 60);
    }
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(getTargetMinutes() * 60);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalSecs = getTargetMinutes() * 60;
  const progressPercent = Math.min(100, Math.round(((totalSecs - secondsLeft) / totalSecs) * 100));

  return (
    <div className="space-y-6" id="focus-timer-container">
      {/* Mode Selector */}
      <div className="flex items-center gap-2 bg-slate-200/70 p-1.5 rounded-2xl w-full max-w-md mx-auto">
        <button
          onClick={() => setMode('focus')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            mode === 'focus' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          <span>Deep Focus</span>
        </button>
        <button
          onClick={() => setMode('shortBreak')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            mode === 'shortBreak' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          <Coffee className="w-3.5 h-3.5" />
          <span>Short Break</span>
        </button>
        <button
          onClick={() => setMode('longBreak')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            mode === 'longBreak' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          <Coffee className="w-3.5 h-3.5" />
          <span>Long Break</span>
        </button>
      </div>

      {/* Main Timer Display */}
      <div
        className={`bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-indigo-900/50 flex flex-col items-center justify-center relative overflow-hidden transition-all ${
          isZenMode ? 'fixed inset-0 z-50 rounded-none border-none' : 'min-h-[400px]'
        }`}
      >
        {/* Background Aura */}
        <div className="absolute w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

        {/* Zen Mode Toggle */}
        <button
          onClick={() => setIsZenMode(!isZenMode)}
          className="absolute top-6 right-6 p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
          title={isZenMode ? 'Exit Zen Mode' : 'Enter Fullscreen Zen Mode'}
          id="zen-mode-toggle-btn"
        >
          {isZenMode ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
        </button>

        {/* Time Text */}
        <div className="text-center z-10 my-8">
          <span className="text-6xl sm:text-8xl font-extrabold font-mono tracking-tight drop-shadow-md text-slate-50">
            {formatTime(secondsLeft)}
          </span>
          <span className="block text-xs uppercase font-bold tracking-widest text-indigo-300 mt-2">
            {mode === 'focus' ? 'Deep Work Interval' : 'Restorative Break'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-md bg-slate-800/80 rounded-full h-2 mb-8 border border-slate-700/50 overflow-hidden">
          <div
            className="bg-indigo-500 h-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 z-10">
          <button
            onClick={handleStartPause}
            className="flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all transform active:scale-95"
            id="focus-start-btn"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5 fill-slate-950" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-slate-950" />
                <span>Start Focus</span>
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="p-3.5 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition-colors"
            title="Reset timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
