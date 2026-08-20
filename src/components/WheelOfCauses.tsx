import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Sparkles, RotateCw, Quote, HeartHandshake, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CAUSES_WHEEL } from '../data/viroseData';
import { CauseItem } from '../types';
import { sound } from '../utils/audio';

export const WheelOfCauses: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedCause, setSelectedCause] = useState<CauseItem | null>(null);
  const rotationRef = useRef(0);
  const angularVelocityRef = useRef(0);
  const lastTickAngleRef = useRef(0);

  const drawWheel = (angle: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 15;
    const numSegments = CAUSES_WHEEL.length;
    const segmentAngle = (Math.PI * 2) / numSegments;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw outer golden ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 8, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Draw Segments
    CAUSES_WHEEL.forEach((cause, i) => {
      const startAngle = angle + i * segmentAngle;
      const endAngle = startAngle + segmentAngle;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = cause.color;
      ctx.fill();

      // Border between segments
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Text label inside slice
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + segmentAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px sans-serif';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 4;
      ctx.fillText(cause.title, radius - 15, 4);
      ctx.restore();
    });

    // Center pin / hub
    ctx.beginPath();
    ctx.arc(centerX, centerY, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
    ctx.fill();
  };

  useEffect(() => {
    drawWheel(0);
  }, []);

  const spinWheel = () => {
    if (isSpinning) return;
    sound.playClick();
    setIsSpinning(true);
    setSelectedCause(null);

    // Initial random angular velocity
    angularVelocityRef.current = Math.random() * 0.15 + 0.35;
    lastTickAngleRef.current = rotationRef.current;

    let animId: number;

    const animate = () => {
      rotationRef.current += angularVelocityRef.current;
      // Friction
      angularVelocityRef.current *= 0.985;

      // Tick sound when passing segment
      const segmentArc = (Math.PI * 2) / CAUSES_WHEEL.length;
      if (Math.abs(rotationRef.current - lastTickAngleRef.current) >= segmentArc) {
        sound.playTick();
        lastTickAngleRef.current = rotationRef.current;
      }

      drawWheel(rotationRef.current);

      if (angularVelocityRef.current > 0.002) {
        animId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animId);
        setIsSpinning(false);

        // Calculate which segment is at the top pointer (pointer is at 3 * Math.PI / 2 or top)
        // Canvas coordinate 0 is 3 o'clock (right). Top pointer is at 12 o'clock (-PI/2 or 3PI/2).
        const normalizedAngle = (rotationRef.current % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const topAngle = (Math.PI * 1.5 - normalizedAngle + Math.PI * 2) % (Math.PI * 2);
        const segmentIndex = Math.floor(topAngle / segmentArc) % CAUSES_WHEEL.length;

        const winner = CAUSES_WHEEL[segmentIndex];
        setSelectedCause(winner);
        sound.playDiagnosisSuccess();
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
        });
        sound.speakPhrase(`Causa detectada: ${winner.title}`);
      }
    };

    animId = requestAnimationFrame(animate);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Title */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-2">
          <HelpCircle className="w-4 h-4 text-emerald-600" />
          <span>Investigação Epidemiológica Doméstica</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          A Roda da Culpa da Virose
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-1">
          Gire a roleta para descobrir a verdadeira causa biológica ou espiritual que culminou na sua virose.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Roulette Column */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative p-2">
            {/* Top Pointer Needle */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-x-10 border-x-transparent border-t-18 border-t-red-600 drop-shadow-md" />

            {/* Canvas */}
            <canvas
              ref={canvasRef}
              width={340}
              height={340}
              className="w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] block"
            />
          </div>

          <button
            id="btn-spin-wheel"
            disabled={isSpinning}
            onClick={spinWheel}
            className="mt-6 py-3.5 px-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all transform active:scale-95 cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            <RotateCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
            <span>{isSpinning ? 'Consultando os Astros...' : 'Girar a Roleta da Culpa'}</span>
          </button>
        </div>

        {/* Result Card Column */}
        <div className="lg:col-span-6">
          {selectedCause ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white p-6 rounded-2xl border-2 border-emerald-500 shadow-xl space-y-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md w-fit">
                <Zap className="w-3.5 h-3.5" />
                Causa Primária Identificada
              </div>

              <h3 className="text-2xl font-black text-slate-900">
                {selectedCause.title}
              </h3>

              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                {selectedCause.description}
              </p>

              {/* Grandma advice */}
              <div className="bg-amber-50/80 p-4 rounded-xl border border-amber-200 space-y-1.5">
                <div className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                  <Quote className="w-4 h-4 text-amber-600" />
                  <span>Conselho Infalível da Vovó:</span>
                </div>
                <p className="text-xs sm:text-sm text-amber-950 font-serif italic">
                  "{selectedCause.grandmaAdvice}"
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
                <span>Eficácia do Conselho: 100%</span>
                <span className="font-semibold text-emerald-600">Tratamento: Repouso & Água</span>
              </div>
            </motion.div>
          ) : (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center text-slate-500">
              <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto mb-3 text-slate-400">
                <RotateCw className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-800 mb-1">
                De quem é a culpa?
              </h4>
              <p className="text-xs max-w-xs mx-auto leading-relaxed">
                Clique no botão ao lado para girar a roleta e revelar qual descuido cotidiano causou seu mal-estar.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
