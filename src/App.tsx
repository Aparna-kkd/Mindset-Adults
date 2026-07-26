import React, { useState, useEffect } from 'react';
import { TabType, UserProgress } from './types';
import { Header } from './components/Header';
import { DailyQuoteCard } from './components/DailyQuoteCard';
import { BreathingExercise } from './components/BreathingExercise';
import { RapidReset } from './components/RapidReset';
import { SoundscapeMixer } from './components/SoundscapeMixer';
import { ThoughtRelease } from './components/ThoughtRelease';
import { FocusTimer } from './components/FocusTimer';
import { MoodJournal } from './components/MoodJournal';
import { DeskStretches } from './components/DeskStretches';
import { getUserProgress } from './utils/storage';
import { setTrackState, stopAllTracks } from './utils/audio';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('breathing');
  const [progress, setProgress] = useState<UserProgress>(getUserProgress());
  const [isMasterAudioPlaying, setIsMasterAudioPlaying] = useState<boolean>(false);

  // Sync user stats
  const refreshProgress = () => {
    setProgress(getUserProgress());
  };

  useEffect(() => {
    refreshProgress();
  }, [activeTab]);

  const handleToggleMasterAudio = () => {
    if (isMasterAudioPlaying) {
      stopAllTracks();
      setIsMasterAudioPlaying(false);
    } else {
      // Start gentle rain by default
      setTrackState('rain', true, 0.4);
      setIsMasterAudioPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        streakDays={progress.streakDays}
        completedResets={progress.completedResetsCount}
        isAudioPlaying={isMasterAudioPlaying}
        onToggleMasterAudio={handleToggleMasterAudio}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 pb-24">
        {/* Daily Mindful Perspective Quote Card */}
        <DailyQuoteCard />

        {/* Tab Views */}
        <div className="mt-4">
          {activeTab === 'breathing' && (
            <BreathingExercise onCompleteSession={refreshProgress} />
          )}
          {activeTab === 'rapid-reset' && (
            <RapidReset onCompleteSession={refreshProgress} />
          )}
          {activeTab === 'sounds' && (
            <SoundscapeMixer />
          )}
          {activeTab === 'thought-release' && (
            <ThoughtRelease onCompleteSession={refreshProgress} />
          )}
          {activeTab === 'focus-timer' && (
            <FocusTimer onCompleteSession={refreshProgress} />
          )}
          {activeTab === 'journal' && (
            <MoodJournal onCompleteSession={refreshProgress} />
          )}
          {activeTab === 'stretches' && (
            <DeskStretches onCompleteSession={refreshProgress} />
          )}
        </div>
      </main>

      {/* Floating Ambient Sound Controller (When sound is active) */}
      {isMasterAudioPlaying && (
        <div className="fixed bottom-4 right-4 z-40 bg-slate-900/90 backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-xl border border-teal-500/30 flex items-center gap-3 animate-fade-in">
          <div className="w-3 h-3 rounded-full bg-teal-400 animate-ping" />
          <div className="text-xs">
            <span className="font-bold text-teal-300 block">Ambient Sound Active</span>
            <span className="text-slate-400 text-[10px]">Gentle background audio playing</span>
          </div>
          <button
            onClick={handleToggleMasterAudio}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors ml-2"
            title="Mute ambient audio"
          >
            <VolumeX className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/50 text-slate-500 text-xs py-6 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-1">
          <p className="font-semibold text-slate-700">Mind Reset • Digital Mental Sanctuary & Clarity Tool</p>
          <p>Created for daily stress relief, guided breathing, focus restoration, and cognitive balance.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
