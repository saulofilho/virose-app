import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Share2, 
  RotateCcw, 
  Pill, 
  Droplet, 
  Coffee, 
  Heart,
  Thermometer,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { POPULAR_SYMPTOMS } from '../data/viroseData';
import { DiagnosisResult } from '../types';
import { sound } from '../utils/audio';

interface DiagnosticScannerProps {
  onGenerateCertificate: (result: DiagnosisResult) => void;
}

export const DiagnosticScanner: React.FC<DiagnosticScannerProps> = ({ onGenerateCertificate }) => {
  const [patientName, setPatientName] = useState('Paciente Saudável');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(['pe-descalco', 'corpo-moido']);
  const [customSymptom, setCustomSymptom] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const scanSteps = [
    'Conectando ao Supercomputador do SUS...',
    'Escaneando temperatura e calafrios dramáticos...',
    'Consultando jurisprudência de pés descalços...',
    'Avaliando choque térmico de abrir a geladeira...',
    'Verificando se bebeu água gelada comendo pizza...',
    'Cruzando dados com a sabedoria das avós...',
    'Finalizando algoritmo: Conclusão inevitável atingida!',
  ];

  // Draw ECG wave animation during scan
  useEffect(() => {
    if (!isScanning) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let x = 0;
    let step = 0;

    const draw = () => {
      if (!ctx || !canvas) return;

      // Semi-transparent background for trailing effect
      ctx.fillStyle = 'rgba(15, 23, 42, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const midY = canvas.height / 2;
      step++;

      // Pulse pattern
      let y = midY;
      const mod = step % 45;
      if (mod === 20) {
        y = midY - 35; // Spike up
        sound.playHeartbeat(750);
      } else if (mod === 24) {
        y = midY + 25; // Spike down
      } else if (mod > 25 && mod < 30) {
        y = midY - 10;
      } else {
        y = midY + Math.sin(step * 0.2) * 4;
      }

      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#10b981';
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 10;
      ctx.fill();

      x += 4;
      if (x > canvas.width) {
        x = 0;
      }

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isScanning]);

  const handleToggleSymptom = (id: string) => {
    sound.playClick();
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleStartDiagnosis = () => {
    if (selectedSymptoms.length === 0 && !customSymptom.trim()) {
      alert('Selecione pelo menos um sintoma para o Dr. Consulta Virtual examinar!');
      return;
    }

    sound.playClick();
    setIsScanning(true);
    setDiagnosisResult(null);
    setScanStepIndex(0);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < scanSteps.length) {
        setScanStepIndex(step);
      } else {
        clearInterval(interval);
        finalizeDiagnosis();
      }
    }, 600);
  };

  const finalizeDiagnosis = () => {
    setIsScanning(false);
    sound.playDiagnosisSuccess();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    const chosenSymptomsText = selectedSymptoms
      .map((id) => POPULAR_SYMPTOMS.find((s) => s.id === id)?.label)
      .filter(Boolean) as string[];

    const result: DiagnosisResult = {
      diagnosis: 'Virose Clássica Não Especificada',
      cid: 'CID-10: B34.9',
      certainty: 99.9,
      patientName: patientName.trim() || 'Paciente Especial',
      selectedSymptoms: chosenSymptomsText,
      customSymptom: customSymptom.trim() || undefined,
      doctorComments: [
        'Quadro clínico clássico: o paciente andou descalço ou pegou vento gelado sem blusa.',
        'O organismo reagiu com mal-estar difuso e necessidade urgente de assistir novela.',
        'Não há motivos para pânico: o tempo e uma boa canja resolverão em até 72 horas.',
      ],
      prescription: [
        {
          medication: 'Dipirona Gotas 500mg/mL',
          dosage: '35 a 40 gotas de 6 em 6 horas',
          instructions: 'Se dor ou febre (e se a preguiça bater muito forte).',
        },
        {
          medication: 'Água Mineral & Água de Coco',
          dosage: '3 a 4 Litros por dia',
          instructions: 'Manter a garrafinha colada no peito 24 horas por dia.',
        },
        {
          medication: 'Canja de Galinha da Vovó',
          dosage: '1 prato fundo bem quente',
          instructions: 'Consumir assistindo filme leve com coberta até o queixo.',
        },
      ],
      homeRemedies: [
        'Colocar meia grossa mesmo se estiver 28 graus',
        'Evitar e-mails urgentes e reuniões desnecessárias',
        'Repouso absoluto na posição horizontal',
      ],
      restDaysRecommended: 3,
      timestamp: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };

    setDiagnosisResult(result);
    sound.speakPhrase(`Diagnóstico concluído para ${result.patientName}. É virose!`);
  };

  const handleCopyShare = () => {
    if (!diagnosisResult) return;
    const text = `🩺 *CONSULTÓRIO VIRTUAL - RESULTADO DO EXAME*\n\n` +
      `👤 *Paciente:* ${diagnosisResult.patientName}\n` +
      `🔍 *Diagnóstico:* ${diagnosisResult.diagnosis} (${diagnosisResult.cid})\n` +
      `🎯 *Certeza Clínica:* ${diagnosisResult.certainty}%\n\n` +
      `📋 *Prescrição Médica:*\n` +
      `• 3L de Água / Soro por dia\n` +
      `• Dipirona e Repouso\n` +
      `• Canja de Galinha Quentinha\n` +
      `• ${diagnosisResult.restDaysRecommended} dias de atestado recomendados\n\n` +
      `🏥 _"Tudo no Brasil é virose até que se prove o contrário."_`;

    navigator.clipboard.writeText(text);
    sound.playBubble();
    alert('Diagnóstico copiado para a área de transferência! Envie no WhatsApp.');
  };

  const filteredSymptoms = POPULAR_SYMPTOMS.filter((s) => {
    if (selectedCategory === 'all') return true;
    return s.category === selectedCategory;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Hero Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-3">
          <Stethoscope className="w-4 h-4 text-emerald-600" />
          <span>Triagem Inteligente 100% Precisa</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Descubra se o seu mal-estar é <span className="text-emerald-600">Virose</span>
        </h1>
        <p className="mt-2 text-slate-600 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Informe o que está sentindo e deixe nosso algoritmo médico nacional cruzar seus sintomas com a sabedoria secular brasileira.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input and Symptom Selector */}
        <div className="lg:col-span-7 space-y-6">
          {/* Patient Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Nome do Paciente
            </label>
            <div className="relative">
              <input
                id="input-patient-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Ex: João da Silva"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all outline-hidden text-sm"
              />
              <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-medium">
                (Identificação)
              </span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id: 'all', label: 'Todos os Sintomas' },
              { id: 'classico', label: '🩺 Clássicos' },
              { id: 'mae', label: '👵 Culpa de Mãe' },
              { id: 'trabalho', label: '💼 Estresse da Firma' },
              { id: 'meme', label: '🍕 Alimentares & Memes' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  sound.playClick();
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Symptoms Grid */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-emerald-600" />
                Marque os Sintomas que você sente:
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                {selectedSymptoms.length} selecionados
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
              {filteredSymptoms.map((symptom) => {
                const isSelected = selectedSymptoms.includes(symptom.id);
                return (
                  <button
                    key={symptom.id}
                    id={`symptom-${symptom.id}`}
                    onClick={() => handleToggleSymptom(symptom.id)}
                    className={`text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-start gap-2.5 ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50/80 text-emerald-950 shadow-xs'
                        : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/80 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md mt-0.5 flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <div>
                      <div className="font-semibold">{symptom.label}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {symptom.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Symptom Input */}
            <div className="pt-3 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Outro sintoma não listado?
              </label>
              <input
                id="input-custom-symptom"
                type="text"
                value={customSymptom}
                onChange={(e) => setCustomSymptom(e.target.value)}
                placeholder="Ex: Tomei chuva saindo da academia e comi miojo vencido..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-hidden"
              />
            </div>
          </div>

          {/* Start Button */}
          <button
            id="btn-start-diagnosis"
            disabled={isScanning}
            onClick={handleStartDiagnosis}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-base shadow-lg shadow-emerald-600/25 transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-5 h-5 animate-spin-slow" />
            <span>Processar Exame Quântico Hospitalar</span>
          </button>
        </div>

        {/* Right Column: Scan Visualizer & Diagnosis Result */}
        <div className="lg:col-span-5 flex flex-col">
          <AnimatePresence mode="wait">
            {isScanning ? (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 text-white p-6 rounded-2xl flex-1 flex flex-col justify-between shadow-xl border border-slate-800"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold tracking-wider uppercase">
                      <Zap className="w-4 h-4 animate-pulse" />
                      Triagem em Execução
                    </div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  </div>

                  {/* ECG Canvas Wave */}
                  <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 mb-6">
                    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1 flex justify-between">
                      <span>Eletrocardiograma Virtual</span>
                      <span className="text-emerald-400">72 BPM NORMAL</span>
                    </div>
                    <canvas
                      ref={canvasRef}
                      width={320}
                      height={100}
                      className="w-full h-24 bg-slate-950 rounded-lg block"
                    />
                  </div>

                  {/* Step Logs */}
                  <div className="space-y-2 font-mono text-xs text-slate-300">
                    <div className="text-emerald-400 font-bold flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      {scanSteps[scanStepIndex]}
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-3">
                      <div
                        className="bg-emerald-500 h-full transition-all duration-300 rounded-full"
                        style={{
                          width: `${((scanStepIndex + 1) / scanSteps.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="text-center text-[11px] text-slate-500 font-mono pt-6">
                  Algoritmo SUS v4.2 - Análise não invasiva
                </div>
              </motion.div>
            ) : diagnosisResult ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-2xl border-2 border-emerald-500 shadow-xl flex-1 flex flex-col justify-between"
              >
                <div>
                  {/* Diagnosis Header */}
                  <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-4 mb-4">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-md uppercase tracking-wider mb-1">
                        Laudo Conclusivo
                      </span>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                        É VIROSE!
                      </h3>
                      <p className="text-xs font-mono text-slate-500">
                        {diagnosisResult.cid} • Certeza: {diagnosisResult.certainty}%
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                  </div>

                  {/* Patient Info */}
                  <div className="bg-slate-50 p-3.5 rounded-xl text-xs space-y-1.5 border border-slate-200/80 mb-4">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Paciente:</span>
                      <span className="font-bold text-slate-800">{diagnosisResult.patientName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Data da Consulta:</span>
                      <span className="font-semibold text-slate-700">{diagnosisResult.timestamp}</span>
                    </div>
                  </div>

                  {/* Prescription Checklist */}
                  <div className="space-y-3 mb-6">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                      <Pill className="w-3.5 h-3.5 text-emerald-600" />
                      Tratamento Prescrito:
                    </h4>
                    <div className="space-y-2">
                      {diagnosisResult.prescription.map((rx, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-100 text-xs"
                        >
                          <div className="font-bold text-emerald-950 flex items-center justify-between">
                            <span>{rx.medication}</span>
                            <span className="text-[10px] text-emerald-700 font-normal">
                              {rx.dosage}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600 mt-0.5">
                            {rx.instructions}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <button
                    id="btn-generate-cert-from-diag"
                    onClick={() => {
                      sound.playClick();
                      onGenerateCertificate(diagnosisResult);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Emitir Atestado Médico Oficial</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      id="btn-share-diagnosis"
                      onClick={handleCopyShare}
                      className="py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copiar Laudo</span>
                    </button>
                    <button
                      id="btn-reset-diagnosis"
                      onClick={() => {
                        sound.playClick();
                        setDiagnosisResult(null);
                      }}
                      className="py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                      <span>Novo Exame</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Idle Placeholder */
              <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-8 flex-1 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100/60 text-emerald-700 flex items-center justify-center mb-4">
                  <Stethoscope className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-1">
                  Aguardando Triagem
                </h3>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Selecione seus sintomas ao lado e clique em "Processar Exame" para receber o diagnóstico definitivo.
                </p>
                <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <Heart className="w-3.5 h-3.5" />
                  <span>100% Taxa de Acerto: Sempre Virose</span>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
