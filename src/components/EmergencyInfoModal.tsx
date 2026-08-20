import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, X, PhoneCall, HeartPulse, CheckCircle2 } from 'lucide-react';
import { sound } from '../utils/audio';

interface EmergencyInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyInfoModal: React.FC<EmergencyInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 relative"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              Aviso Médico & Educativo
            </h3>
            <p className="text-xs text-slate-500 font-medium">Informações de Utilidade Pública</p>
          </div>
        </div>

        {/* Humorous / Satirical Notice */}
        <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
          <strong>Aviso:</strong> Este aplicativo é uma homenagem bem-humorada à cultura popular brasileira do diagnóstico de virose. As simulações e atestados têm finalidade lúdica e de entretenimento.
        </div>

        {/* Real Medical Guidelines */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
            <HeartPulse className="w-4 h-4 text-emerald-600" />
            Quando procurar atendimento médico real imediatamente:
          </h4>
          <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <li>Febre superior a 38.5ºC persistente por mais de 72 horas</li>
            <li>Dificuldade para respirar, chiado no peito ou lábios arroxeados</li>
            <li>Sintomas graves de desidratação (olhos fundos, boca seca, ausência de urina)</li>
            <li>Rigidez de nuca, confusão mental ou sonolência excessiva</li>
            <li>Manchas vermelhas na pele que não somem ao pressionar</li>
          </ul>
        </div>

        {/* Emergency Contacts in Brazil */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-red-50 p-3.5 rounded-2xl border border-red-200 flex items-center gap-3">
            <PhoneCall className="w-5 h-5 text-red-600 shrink-0" />
            <div>
              <div className="text-[10px] text-red-800 font-bold uppercase">SAMU (Urgência)</div>
              <div className="text-lg font-black text-red-950">Ligue 192</div>
            </div>
          </div>

          <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 flex items-center gap-3">
            <PhoneCall className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <div className="text-[10px] text-emerald-800 font-bold uppercase">Disque Saúde</div>
              <div className="text-lg font-black text-emerald-950">Ligue 136</div>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer"
        >
          Entendido! Voltar ao Aplicativo
        </button>
      </motion.div>
    </div>
  );
};
