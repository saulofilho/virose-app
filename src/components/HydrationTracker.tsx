import React, { useState, useEffect } from 'react';
import { 
  Droplets, 
  Plus, 
  Minus, 
  RotateCcw, 
  HeartHandshake, 
  Sparkles, 
  Scale, 
  AlertTriangle, 
  CheckCircle,
  CupSoda
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

export const HydrationTracker: React.FC = () => {
  const [weightKg, setWeightKg] = useState<number>(70);
  const [consumedMl, setConsumedMl] = useState<number>(1000);
  const [customGlassMl, setCustomGlassMl] = useState<number>(250);

  // Daily target: 35ml per kg of body weight
  const dailyTargetMl = Math.round(weightKg * 35);
  const progressPercent = Math.min(100, Math.round((consumedMl / dailyTargetMl) * 100));

  useEffect(() => {
    const saved = localStorage.getItem('virose_water_consumed');
    if (saved) setConsumedMl(Number(saved));
  }, []);

  const addWater = (ml: number) => {
    sound.playBubble();
    const next = Math.max(0, consumedMl + ml);
    setConsumedMl(next);
    localStorage.setItem('virose_water_consumed', String(next));

    if (next >= dailyTargetMl && consumedMl < dailyTargetMl) {
      sound.playDiagnosisSuccess();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
      sound.speakPhrase('Parabéns! Meta de hidratação atingida. O vírus não tem chance!');
    }
  };

  const resetWater = () => {
    sound.playClick();
    setConsumedMl(0);
    localStorage.setItem('virose_water_consumed', '0');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-semibold border border-sky-200 mb-2">
          <Droplets className="w-4 h-4 text-sky-600" />
          <span>O Remédio Mais Barato e Eficaz</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Central de Hidratação & Soro Caseiro
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-1">
          Em qualquer virose, a hidratação é 90% do tratamento. Calcule sua meta e acompanhe seus copos d’água diários.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Water Tank & Logger */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            {/* Weight Input */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-sky-600" />
                  Seu Peso Corporal:
                </span>
                <span className="text-sky-700 font-extrabold">{weightKg} kg</span>
              </label>
              <input
                id="input-weight-kg"
                type="range"
                min="35"
                max="130"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-medium mt-1">
                <span>Meta calculada (35ml/kg):</span>
                <span className="font-bold text-slate-800">{dailyTargetMl} mL/dia</span>
              </div>
            </div>

            {/* Visual Water Jar */}
            <div className="relative bg-slate-100 rounded-2xl h-44 overflow-hidden border-2 border-sky-200 flex flex-col justify-end shadow-inner">
              {/* Water Liquid */}
              <div
                className="bg-gradient-to-t from-sky-600 to-sky-400 w-full transition-all duration-500 relative flex items-center justify-center text-white font-black text-xl shadow-lg"
                style={{ height: `${progressPercent}%` }}
              >
                {/* Wave effect bubble */}
                <div className="absolute top-0 left-0 right-0 h-3 bg-sky-300/60 rounded-full animate-pulse" />
                <span className="relative z-10 drop-shadow-md">
                  {consumedMl} / {dailyTargetMl} mL
                </span>
              </div>

              {/* Percentage Badge */}
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-xs font-bold text-sky-800 shadow-xs border border-sky-100">
                {progressPercent}% Concluído
              </div>
            </div>

            {/* Quick Add Buttons */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                id="btn-add-250ml"
                onClick={() => addWater(250)}
                className="py-3 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 font-bold text-xs flex flex-col items-center gap-1 transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-sky-600" />
                <span>+250 mL</span>
                <span className="text-[10px] text-sky-700 font-normal">Copo padrão</span>
              </button>

              <button
                id="btn-add-500ml"
                onClick={() => addWater(500)}
                className="py-3 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 font-bold text-xs flex flex-col items-center gap-1 transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-sky-600" />
                <span>+500 mL</span>
                <span className="text-[10px] text-sky-700 font-normal">Garrafinha</span>
              </button>

              <button
                id="btn-minus-250ml"
                onClick={() => addWater(-250)}
                className="py-3 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex flex-col items-center gap-1 transition-all active:scale-95 cursor-pointer"
              >
                <Minus className="w-4 h-4 text-slate-500" />
                <span>-250 mL</span>
                <span className="text-[10px] text-slate-500 font-normal">Corrigir</span>
              </button>
            </div>

            {/* Reset Button */}
            <div className="flex justify-end">
              <button
                id="btn-reset-water"
                onClick={resetWater}
                className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Zerar contador de hoje</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Authentic Oral Rehydration Recipe & Survival Guide */}
        <div className="lg:col-span-6 space-y-6">
          {/* Authentic Soro Caseiro Card */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border-2 border-emerald-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-emerald-800 font-black text-base">
              <CupSoda className="w-5 h-5 text-emerald-600" />
              <span>Receita Oficial do Soro Caseiro (Ministério da Saúde)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              O soro caseiro repõe eletrólitos e previne a desidratação causada por febre, vômito ou diarreia.
            </p>

            <div className="space-y-2.5 bg-white p-4 rounded-xl border border-emerald-100 text-xs">
              <div className="flex items-center gap-2 text-slate-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span><strong>1 copo (200 mL)</strong> de água mineral, filtrada ou fervida</span>
              </div>
              <div className="flex items-center gap-2 text-slate-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span><strong>1 colher de sopa rasa</strong> de açúcar (20g)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span><strong>1 colher de café ou chá rasa</strong> de sal (3.5g)</span>
              </div>
            </div>

            <p className="text-[11px] text-emerald-800 font-medium italic">
              * Dica: Misture bem até dissolver. Beba em pequenos goles ao longo do dia. O gosto deve lembrar água de coco natural (nem doce demais, nem salgado).
            </p>
          </div>

          {/* Real Life Caution / Warning Signs */}
          <div className="bg-amber-50/80 p-5 rounded-2xl border border-amber-200 space-y-3">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Sinais Reais de Alerta: Quando ir ao Hospital?</span>
            </div>
            <ul className="text-xs text-amber-950 space-y-1.5 list-disc list-inside">
              <li>Febre alta persistente por mais de 72 horas</li>
              <li>Sinais de desidratação (boca muito seca, urina muito escura/ausente)</li>
              <li>Falta de ar ou dor aguda no peito ao respirar</li>
              <li>Vômitos contínuos sem conseguir reter líquidos</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
