import React from 'react';
import { Activity, Volume2, VolumeX, ShieldAlert, HeartPulse } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  onOpenEmergency: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isMuted,
  setIsMuted,
  onOpenEmergency,
}) => {
  const toggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    sound.setMuted(nextState);
    if (!nextState) {
      sound.playClick();
    }
  };

  const navItems = [
    { id: 'triagem', label: '🩺 Triagem Virtual' },
    { id: 'atestado', label: '📄 Atestado Oficial' },
    { id: 'arcade', label: '👾 Jogo da Virose' },
    { id: 'roleta', label: '🎡 Roda da Culpa' },
    { id: 'hidratacao', label: '💧 Hidratação & Soro' },
    { id: 'soundboard', label: '🔊 Vozes do SUS' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            id="nav-logo"
            onClick={() => {
              setActiveTab('triagem');
              sound.playClick();
            }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">VIROSE</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">MED 100%</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Diagnóstico Infalível do Brasil</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/80">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  sound.playClick();
                }}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  activeTab === item.id
                    ? 'bg-white text-emerald-800 shadow-xs shadow-slate-950/5 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2">
            <button
              id="btn-sound-toggle"
              onClick={toggleSound}
              title={isMuted ? 'Ativar som' : 'Silenciar som'}
              className={`p-2 rounded-lg border transition-colors ${
                isMuted
                  ? 'bg-slate-100 text-slate-400 border-slate-200 hover:text-slate-700'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            <button
              id="btn-emergency-info"
              onClick={() => {
                sound.playClick();
                onOpenEmergency();
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 text-xs font-semibold transition-colors"
            >
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span className="hidden sm:inline">Aviso Médico Real</span>
            </button>
          </div>
        </div>

        {/* Mobile Sub Navigation Scroll */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto py-2 no-scrollbar border-t border-slate-100">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                sound.playClick();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                activeTab === item.id
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
