import React, { useState } from 'react';
import { GROUNDING_STEPS } from '../data/mindset';
import { incrementResetsCompleted } from '../utils/storage';
import { Eye, ShieldCheck, CheckCircle2, RefreshCw, ArrowRight, Sparkles, HeartHandshake } from 'lucide-react';
import confetti from 'canvas-confetti';

interface RapidResetProps {
  onCompleteSession: () => void;
}

export const RapidReset: React.FC<RapidResetProps> = ({ onCompleteSession }) => {
  const [activeTechnique, setActiveTechnique] = useState<'grounding' | 'eye' | 'posture'>('grounding');
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [inputs, setInputs] = useState<Record<number, string[]>>({});
  const [isDone, setIsDone] = useState<boolean>(false);

  // Grounding Step Progress
  const currentGroundingStep = GROUNDING_STEPS[currentStepIndex];

  const handleNextStep = () => {
    if (currentStepIndex < GROUNDING_STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setIsDone(true);
      incrementResetsCompleted();
      onCompleteSession();
      try {
        confetti({ particleCount: 50, spread: 60 });
      } catch {}
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
    setInputs({});
    setIsDone(false);
  };

  return (
    <div className="space-y-6" id="rapid-reset-container">
      {/* Technique Selector */}
      <div className="flex items-center gap-2 bg-slate-200/70 p-1.5 rounded-2xl w-full max-w-lg mx-auto">
        <button
          onClick={() => { setActiveTechnique('grounding'); handleReset(); }}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
            activeTechnique === 'grounding'
              ? 'bg-white text-teal-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
          id="technique-grounding-btn"
        >
          5-4-3-2-1 Sensory Grounding
        </button>
        <button
          onClick={() => { setActiveTechnique('eye'); handleReset(); }}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
            activeTechnique === 'eye'
              ? 'bg-white text-teal-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
          id="technique-eye-btn"
        >
          Eye & Screen Detox
        </button>
        <button
          onClick={() => { setActiveTechnique('posture'); handleReset(); }}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
            activeTechnique === 'posture'
              ? 'bg-white text-teal-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
          id="technique-posture-btn"
        >
          Jaw & Shoulder Release
        </button>
      </div>

      {/* Grounding Technique Interactive Guide */}
      {activeTechnique === 'grounding' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block">
                Instant Panic & Overwhelm Antidote
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mt-0.5">
                5-4-3-2-1 Grounding Method
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 font-bold text-xs">
              Step {currentStepIndex + 1} of 5
            </span>
          </div>

          {!isDone ? (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-50 to-emerald-50/60 p-6 rounded-2xl border border-teal-100">
                <div className="flex items-center gap-3 text-teal-900 mb-2">
                  <div className="w-8 h-8 rounded-full bg-teal-600 text-white font-extrabold text-sm flex items-center justify-center">
                    {currentGroundingStep.count}
                  </div>
                  <h3 className="text-lg font-bold">
                    {currentGroundingStep.title} ({currentGroundingStep.sense})
                  </h3>
                </div>
                <p className="text-sm text-slate-700 font-medium">
                  {currentGroundingStep.prompt}
                </p>
                <span className="block text-xs text-slate-500 italic mt-2">
                  {currentGroundingStep.example}
                </span>
              </div>

              {/* Action Prompt */}
              <div className="text-center py-4">
                <p className="text-sm font-semibold text-slate-800">
                  Acknowledge each items slowly in your mind or speak them softly.
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-between gap-2">
                {GROUNDING_STEPS.map((s, idx) => (
                  <div
                    key={s.step}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      idx <= currentStepIndex ? 'bg-teal-600' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              {/* Next Step Button */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={handleNextStep}
                  id="grounding-next-btn"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-sm transition-all"
                >
                  <span>{currentStepIndex === GROUNDING_STEPS.length - 1 ? 'Finish Grounding' : 'Next Grounding Sense'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold font-serif-display text-slate-900">
                Grounded & Re-Centered
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                You have brought your focus back to the present sensory reality. Your autonomic nervous system is now calmer and more regulated.
              </p>
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Repeat Grounding</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Eye & Screen Detox Technique */}
      {activeTechnique === 'eye' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif-display text-slate-900">
                20-20-20 Visual Screen Rest
              </h2>
              <p className="text-xs text-slate-500">
                Reduces ciliary muscle fatigue, dry eyes, and screen headaches
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-center">
              <span className="block font-extrabold text-2xl text-sky-800">20 Feet</span>
              <span className="text-xs font-semibold text-sky-900 mt-1 block">Look Far Away</span>
              <p className="text-xs text-slate-600 mt-2">
                Shift gaze to a distant object across the room or out a window.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-center">
              <span className="block font-extrabold text-2xl text-sky-800">20 Seconds</span>
              <span className="text-xs font-semibold text-sky-900 mt-1 block">Hold Visual Focus</span>
              <p className="text-xs text-slate-600 mt-2">
                Allow the focal lenses in your eyes to completely relax.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-center">
              <span className="block font-extrabold text-2xl text-sky-800">Warm Palming</span>
              <span className="text-xs font-semibold text-sky-900 mt-1 block">Soothe Optic Nerve</span>
              <p className="text-xs text-slate-600 mt-2">
                Cover eyes gently with warm palms for 30 seconds.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Jaw & Shoulder Posture Release */}
      {activeTechnique === 'posture' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif-display text-slate-900">
                Instant Micro Posture Release
              </h2>
              <p className="text-xs text-slate-500">
                Check and un-clench physical stress hotspots
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { title: 'Unclench Your Jaw', desc: 'Separate your teeth and rest your tongue gently behind upper front teeth.' },
              { title: 'Drop Shoulders Down', desc: 'Inhale deeply, shrug up, then exhale fully letting shoulders fall away from ears.' },
              { title: 'Unfurrow Your Brow', desc: 'Smooth the forehead muscles between your eyebrows.' },
              { title: 'Relax Stomach Muscles', desc: 'Allow your belly to expand naturally rather than holding tension in your core.' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <Sparkles className="w-4 h-4 text-violet-600 shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-sm text-slate-900">{item.title}</span>
                  <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
