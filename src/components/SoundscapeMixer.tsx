import React, { useState, useEffect } from 'react';
import { SoundTrack } from '../types';
import { setTrackState, updateTrackVolume, stopAllTracks } from '../utils/audio';
import { Volume2, VolumeX, CloudRain, Waves, Wind, Radio, Zap, Sparkles } from 'lucide-react';

const TRACK_DEFS = [
  { id: 'rain', name: 'Gentle Rain', category: 'nature', icon: CloudRain, defaultVol: 0.5 },
  { id: 'ocean', name: 'Ocean Waves', category: 'nature', icon: Waves, defaultVol: 0.4 },
  { id: 'wind', name: 'Forest Wind', category: 'nature', icon: Wind, defaultVol: 0.3 },
  { id: 'brown-noise', name: 'Deep Brown Noise', category: 'noise', icon: Radio, defaultVol: 0.35 },
  { id: 'binaural-alpha', name: '10Hz Alpha Binaural', category: 'binaural', icon: Zap, defaultVol: 0.25 },
];

export const SoundscapeMixer: React.FC = () => {
  const [tracks, setTracks] = useState<SoundTrack[]>(
    TRACK_DEFS.map((t) => ({
      id: t.id,
      name: t.name,
      category: t.category as SoundTrack['category'],
      icon: t.id,
      volume: t.defaultVol,
      isPlaying: false,
    }))
  );

  const toggleTrack = (id: string) => {
    setTracks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextState = !t.isPlaying;
          setTrackState(t.id, nextState, t.volume);
          return { ...t, isPlaying: nextState };
        }
        return t;
      })
    );
  };

  const handleVolumeChange = (id: string, vol: number) => {
    setTracks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          updateTrackVolume(id, vol);
          return { ...t, volume: vol };
        }
        return t;
      })
    );
  };

  const applyPreset = (presetName: string) => {
    stopAllTracks();
    setTracks((prev) =>
      prev.map((t) => {
        let play = false;
        let vol = t.volume;

        if (presetName === 'rain-focus') {
          if (t.id === 'rain') { play = true; vol = 0.6; }
          if (t.id === 'binaural-alpha') { play = true; vol = 0.2; }
        } else if (presetName === 'coastal') {
          if (t.id === 'ocean') { play = true; vol = 0.6; }
          if (t.id === 'wind') { play = true; vol = 0.3; }
        } else if (presetName === 'deep-calm') {
          if (t.id === 'brown-noise') { play = true; vol = 0.5; }
          if (t.id === 'wind') { play = true; vol = 0.3; }
        }

        if (play) {
          setTrackState(t.id, true, vol);
        }
        return { ...t, isPlaying: play, volume: vol };
      })
    );
  };

  const stopAll = () => {
    stopAllTracks();
    setTracks((prev) => prev.map((t) => ({ ...t, isPlaying: false })));
  };

  const activeCount = tracks.filter((t) => t.isPlaying).length;

  return (
    <div className="space-y-6" id="soundscape-mixer-container">
      {/* Top Banner & Quick Presets */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 block">
              Synthesized Audio Engine
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mt-0.5">
              Ambient Soundscape Blender
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Mix soothing natural acoustics and alpha waves for focus or relaxation.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={stopAll}
              disabled={activeCount === 0}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold disabled:opacity-50 transition-colors"
              id="soundscape-mute-all-btn"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>Mute All</span>
            </button>
          </div>
        </div>

        {/* Quick Blend Presets */}
        <div className="mt-6">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Quick Sound Presets
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => applyPreset('rain-focus')}
              className="px-3.5 py-2 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold hover:bg-teal-100 transition-colors flex items-center gap-1.5"
            >
              <CloudRain className="w-3.5 h-3.5 text-teal-600" />
              <span>Deep Rain Focus</span>
            </button>
            <button
              onClick={() => applyPreset('coastal')}
              className="px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-xs font-semibold hover:bg-sky-100 transition-colors flex items-center gap-1.5"
            >
              <Waves className="w-3.5 h-3.5 text-sky-600" />
              <span>Coastal Retreat</span>
            </button>
            <button
              onClick={() => applyPreset('deep-calm')}
              className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-semibold hover:bg-indigo-100 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Brown Noise Quiet</span>
            </button>
          </div>
        </div>
      </div>

      {/* Individual Sound Track Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tracks.map((track) => {
          const trackDef = TRACK_DEFS.find((t) => t.id === track.id)!;
          const IconComponent = trackDef.icon;

          return (
            <div
              key={track.id}
              className={`p-5 rounded-2xl border transition-all duration-200 ${
                track.isPlaying
                  ? 'bg-gradient-to-br from-teal-900 to-slate-900 text-white border-teal-600/60 shadow-md ring-2 ring-teal-500/20'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${track.isPlaying ? 'bg-teal-500/20 text-teal-300' : 'bg-slate-100 text-slate-700'}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-sm block">{track.name}</span>
                    <span className={`text-[10px] uppercase font-semibold tracking-wider ${track.isPlaying ? 'text-teal-300' : 'text-slate-500'}`}>
                      {track.category}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => toggleTrack(track.id)}
                  id={`track-toggle-${track.id}`}
                  className={`p-2.5 rounded-xl transition-colors ${
                    track.isPlaying
                      ? 'bg-teal-500 text-slate-950 font-bold shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                  title={track.isPlaying ? 'Pause sound' : 'Play sound'}
                >
                  {track.isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
              </div>

              {/* Volume Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className={track.isPlaying ? 'text-slate-300' : 'text-slate-500'}>Volume</span>
                  <span className={track.isPlaying ? 'text-teal-300' : 'text-slate-700'}>
                    {Math.round(track.volume * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={track.volume}
                  onChange={(e) => handleVolumeChange(track.id, parseFloat(e.target.value))}
                  className="w-full accent-teal-500 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
