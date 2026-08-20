import React, { useState } from 'react';
import { 
  Volume2, 
  Sparkles, 
  Stethoscope, 
  Droplets, 
  Pill, 
  FileText, 
  Wind, 
  Soup, 
  Activity, 
  Stamp, 
  Bell
} from 'lucide-react';
import { SOUNDBOARD_TRACKS } from '../data/viroseData';
import { sound } from '../utils/audio';

export const Soundboard: React.FC = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  const handlePlayTrack = (id: string, phrase: string) => {
    setPlayingId(id);
    sound.speakPhrase(phrase);
    setTimeout(() => {
      setPlayingId(null);
    }, 2000);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-5 h-5" />;
      case 'Droplets': return <Droplets className="w-5 h-5" />;
      case 'Pill': return <Pill className="w-5 h-5" />;
      case 'FileText': return <FileText className="w-5 h-5" />;
      case 'Wind': return <Wind className="w-5 h-5" />;
      case 'Soup': return <Soup className="w-5 h-5" />;
      default: return <Volume2 className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-semibold border border-purple-200 mb-2">
          <Volume2 className="w-4 h-4 text-purple-600" />
          <span>Soundboard Interativo</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Vozes & Efeitos do Consultório
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-1">
          Toque para ouvir as frases mais clássicas ditas por médicos e avós em todos os cantos do Brasil.
        </p>
      </div>

      {/* Voice Phrases Grid */}
      <div className="mb-10">
        <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-600" />
          Frases Clássicas do Diagnóstico:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          {SOUNDBOARD_TRACKS.map((track) => {
            const isPlaying = playingId === track.id;
            return (
              <button
                key={track.id}
                id={`btn-sound-${track.id}`}
                onClick={() => handlePlayTrack(track.id, track.phrase)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                  isPlaying
                    ? 'bg-purple-100 border-purple-400 shadow-md scale-102'
                    : 'bg-white hover:bg-purple-50/60 border-slate-200 hover:border-purple-200 shadow-xs'
                }`}
              >
                <div className={`p-2.5 rounded-xl text-purple-700 bg-purple-100/80 shrink-0 ${isPlaying ? 'animate-bounce' : ''}`}>
                  {getIcon(track.icon)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{track.title}</span>
                    <span className="text-[10px] font-semibold bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded-md">
                      {track.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 italic">
                    "{track.phrase}"
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Medical Instruments Audio SFX */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
        <h2 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Sons de Equipamentos Hospitalares (Sintetizados via Web Audio)
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => sound.playHeartbeat(750)}
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 text-xs font-bold text-emerald-300 flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
            <span>Bip Monitor Cardíaco</span>
          </button>

          <button
            onClick={() => sound.playStamp()}
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 text-xs font-bold text-red-300 flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Stamp className="w-5 h-5 text-red-400" />
            <span>Batida do Carimbo</span>
          </button>

          <button
            onClick={() => sound.playBubble()}
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 text-xs font-bold text-sky-300 flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Droplets className="w-5 h-5 text-sky-400" />
            <span>Gole d'Água Gelada</span>
          </button>

          <button
            onClick={() => sound.playDiagnosisSuccess()}
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl border border-slate-700 text-xs font-bold text-amber-300 flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5 text-amber-400" />
            <span>Chime da Alta Médica</span>
          </button>
        </div>
      </div>
    </div>
  );
};
