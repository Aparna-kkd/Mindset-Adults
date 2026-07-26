import React from 'react';
import { TabType } from '../types';
import { Wind, Zap, Volume2, Sparkles, Timer, Heart, Activity, Flame, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  streakDays: number;
  completedResets: number;
  isAudioPlaying: boolean;
  onToggleMasterAudio: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  streakDays,
  completedResets,
  isAudioPlaying,
  onToggleMasterAudio,
}) => {
  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'breathing', label: 'Guided Breath', icon: <Wind className="w-4 h-4" /> },
    { id: 'rapid-reset', label: '60s Grounding', icon: <Zap className="w-4 h-4" /> },
    { id: 'sounds', label: 'Soundscapes', icon: <Volume2 className="w-4 h-4" /> },
    { id: 'thought-release', label: 'Mind Dump', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'focus-timer', label: 'Zen Focus', icon: <Timer className="w-4 h-4" /> },
    { id: 'journal', label: 'Mood & Journal', icon: <Heart className="w-4 h-4" /> },
    { id: 'stretches', label: 'Body Reset', icon: <Activity className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-40 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('breathing')} 
            className="flex items-center gap-3 cursor-pointer group"
            id="header-logo-container"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform duration-200">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif-display text-xl font-bold tracking-tight text-slate-900 group-hover:text-teal-700 transition-colors">
                Mind Reset
              </span>
              <span className="block text-[10px] uppercase font-semibold tracking-wider text-teal-600">
                Mental Clarity & Relief
              </span>
            </div>
          </div>

          {/* Quick Stats & Audio toggle */}
          <div className="flex items-center gap-3">
            {/* Streak Badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200/70 rounded-full text-xs font-semibold text-amber-800" title="Active Daily Streak">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{streakDays} Day Streak</span>
            </div>

            {/* Total Resets */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 border border-teal-200/70 rounded-full text-xs font-semibold text-teal-800" title="Completed Mind Resets">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>{completedResets} Resets</span>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={onToggleMasterAudio}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border ${
                isAudioPlaying 
                  ? 'bg-teal-600 text-white border-teal-600 shadow-sm shadow-teal-600/30 animate-pulse' 
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/70'
              }`}
              id="header-audio-toggle-btn"
              title={isAudioPlaying ? 'Mute ambient soundscapes' : 'Play background ambient soundscape'}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isAudioPlaying ? 'Audio Active' : 'Sound Ambient'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-100" id="main-navigation-tabs">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                id={`nav-tab-${tab.id}`}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-teal-600 text-white font-semibold shadow-xs shadow-teal-600/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
