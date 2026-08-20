import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { DiagnosticScanner } from './components/DiagnosticScanner';
import { MedicalCertificate } from './components/MedicalCertificate';
import { VirusArcadeGame } from './components/VirusArcadeGame';
import { WheelOfCauses } from './components/WheelOfCauses';
import { HydrationTracker } from './components/HydrationTracker';
import { Soundboard } from './components/Soundboard';
import { EmergencyInfoModal } from './components/EmergencyInfoModal';
import { DiagnosisResult } from './types';
import { HeartPulse, Droplets, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('triagem');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState<boolean>(false);
  const [latestDiagnosis, setLatestDiagnosis] = useState<DiagnosisResult | null>(null);

  const handleGenerateCertificateFromDiagnosis = (result: DiagnosisResult) => {
    setLatestDiagnosis(result);
    setActiveTab('atestado');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        onOpenEmergency={() => setIsEmergencyModalOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        {activeTab === 'triagem' && (
          <DiagnosticScanner onGenerateCertificate={handleGenerateCertificateFromDiagnosis} />
        )}
        {activeTab === 'atestado' && (
          <MedicalCertificate initialResult={latestDiagnosis} />
        )}
        {activeTab === 'arcade' && <VirusArcadeGame />}
        {activeTab === 'roleta' && <WheelOfCauses />}
        {activeTab === 'hidratacao' && <HydrationTracker />}
        {activeTab === 'soundboard' && <Soundboard />}
      </main>

      {/* Emergency / Real Info Modal */}
      <EmergencyInfoModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <div className="flex items-center justify-center gap-1.5 font-bold text-slate-700">
            <HeartPulse className="w-4 h-4 text-emerald-600 animate-pulse" />
            <span>VIROSE.MED • Diagnóstico 100% Garantido</span>
          </div>
          <p className="max-w-md mx-auto text-slate-500">
            "Não importa o sintoma: tome bastante líquido, repouse e pegue 3 dias de atestado."
          </p>
          <div className="text-[11px] text-slate-400 flex items-center justify-center gap-2">
            <span>Desenvolvido com carinho, soro caseiro & dipirona</span>
            <span>•</span>
            <button
              onClick={() => setIsEmergencyModalOpen(true)}
              className="text-emerald-700 hover:underline font-semibold cursor-pointer"
            >
              Aviso Médico Oficial
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
