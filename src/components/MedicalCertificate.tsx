import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Stamp, 
  Printer, 
  Copy, 
  Check, 
  Sparkles, 
  Calendar, 
  User, 
  Building2, 
  AlertCircle,
  Clock,
  ShieldCheck,
  Download
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MedicalCertificateData, DiagnosisResult } from '../types';
import { sound } from '../utils/audio';

interface MedicalCertificateProps {
  initialResult: DiagnosisResult | null;
}

export const MedicalCertificate: React.FC<MedicalCertificateProps> = ({ initialResult }) => {
  const [certData, setCertData] = useState<MedicalCertificateData>({
    patientName: initialResult?.patientName || 'Paciente Vítima de Virose',
    patientId: '000.123.456-78',
    daysOfRest: initialResult?.restDaysRecommended || 3,
    startDate: new Date().toISOString().split('T')[0],
    diagnosisName: initialResult?.diagnosis || 'Virose Clássica Não Especificada',
    cidCode: initialResult?.cid || 'CID-10: B34.9',
    doctorName: 'Dr. Roberto Virose Jr.',
    doctorCrm: 'CRM/BR 404.000-VIROSE',
    clinicName: 'Hospital Geral do Repouso & Triagem Nacional',
    city: 'Brasília - DF',
    isStamped: true,
    notes: 'Paciente necessita de isolamento de mensagens de trabalho, ingestão maciça de líquidos e uso contínuo de meias quentes.',
  });

  const [hasStamped, setHasStamped] = useState(true);
  const [copied, setCopied] = useState(false);
  const certRef = useRef<HTMLDivElement>(null);

  const handleApplyStamp = () => {
    sound.playStamp();
    setHasStamped(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.7 },
    });
  };

  const handleCopyText = () => {
    const formattedDate = new Date(certData.startDate).toLocaleDateString('pt-BR');
    const text = 
      `📋 *ATESTADO MÉDICO OFICIAL*\n\n` +
      `🏥 *${certData.clinicName}*\n` +
      `🩺 *Médico:* ${certData.doctorName} (${certData.doctorCrm})\n\n` +
      `Atesto para os devidos fins que o(a) Sr.(a) *${certData.patientName}* esteve sob meus cuidados médicos na presente data e necessita de *${certData.daysOfRest} dia(s)* de afastamento de suas atividades laborais e acadêmicas a partir de ${formattedDate}.\n\n` +
      `🔍 *Diagnóstico:* ${certData.diagnosisName} (${certData.cidCode})\n` +
      `📝 *Recomendações:* ${certData.notes}\n\n` +
      `📍 ${certData.city}, ${formattedDate}\n` +
      `[Carimbo Digital: HOMOLOGADO - CRM 404-BR]`;

    navigator.clipboard.writeText(text);
    sound.playBubble();
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-3">
          <FileText className="w-4 h-4 text-emerald-600" />
          <span>Documento Homologado</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Gerador de Atestado & Receita
        </h1>
        <p className="mt-2 text-slate-600 max-w-xl mx-auto text-sm">
          Gere um atestado médico bem-humorado e oficializado para justificar o seu repouso merecido.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
              <User className="w-4 h-4 text-emerald-600" />
              Dados do Atestado
            </h2>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nome do Paciente:
              </label>
              <input
                id="input-cert-patient"
                type="text"
                value={certData.patientName}
                onChange={(e) => setCertData({ ...certData, patientName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-hidden font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex justify-between">
                <span>Dias de Afastamento:</span>
                <span className="text-emerald-700 font-bold">{certData.daysOfRest} dia(s)</span>
              </label>
              <input
                id="input-cert-days"
                type="range"
                min="1"
                max="14"
                value={certData.daysOfRest}
                onChange={(e) => setCertData({ ...certData, daysOfRest: Number(e.target.value) })}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>1 dia (só o susto)</span>
                <span>7 dias</span>
                <span>14 dias (virose brava)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Data de Início:
              </label>
              <input
                id="input-cert-date"
                type="date"
                value={certData.startDate}
                onChange={(e) => setCertData({ ...certData, startDate: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tipo de Virose / CID:
              </label>
              <select
                id="select-cert-cid"
                value={certData.cidCode}
                onChange={(e) => {
                  const val = e.target.value;
                  let name = 'Virose Clássica Não Especificada';
                  if (val.includes('B34.1')) name = 'Virose Pós-Choque Térmico';
                  if (val.includes('B34.2')) name = 'Virose de Segunda-feira Crônica';
                  if (val.includes('B34.8')) name = 'Virose Provocada por Vento Encanado';
                  setCertData({ ...certData, cidCode: val, diagnosisName: name });
                }}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-hidden bg-white"
              >
                <option value="CID-10: B34.9">CID-10: B34.9 - Virose Clássica</option>
                <option value="CID-10: B34.1">CID-10: B34.1 - Choque Térmico</option>
                <option value="CID-10: B34.2">CID-10: B34.2 - Virose de Segunda-feira</option>
                <option value="CID-10: B34.8">CID-10: B34.8 - Vento nas Costas</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Médico Responsável:
              </label>
              <input
                id="input-cert-doctor"
                type="text"
                value={certData.doctorName}
                onChange={(e) => setCertData({ ...certData, doctorName: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-hidden"
              />
            </div>

            {/* Stamp Button */}
            <button
              id="btn-stamp-action"
              onClick={handleApplyStamp}
              className="w-full py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Stamp className="w-4 h-4" />
              <span>Bater Carimbo Oficial</span>
            </button>
          </div>

          {/* Share / Print Buttons */}
          <div className="space-y-2">
            <button
              id="btn-copy-cert-whatsapp"
              onClick={handleCopyText}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copiado com Sucesso!' : 'Copiar Texto para o Chefe'}</span>
            </button>

            <button
              id="btn-print-cert"
              onClick={handlePrint}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-500" />
              <span>Imprimir / Salvar PDF</span>
            </button>
          </div>
        </div>

        {/* Certificate Display (Realistic Paper Layout) */}
        <div className="lg:col-span-8">
          <div
            ref={certRef}
            id="medical-certificate-sheet"
            className="bg-white border-2 border-slate-300 rounded-2xl p-6 sm:p-10 shadow-xl relative overflow-hidden text-slate-800 font-serif"
            style={{
              backgroundImage: 'radial-gradient(#f1f5f9 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px',
            }}
          >
            {/* Watermark Logo */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
              <div className="font-sans font-black text-9xl tracking-widest text-slate-900 rotate-[-25deg]">
                VIROSE
              </div>
            </div>

            {/* Header / Letterhead */}
            <div className="text-center border-b-2 border-slate-800 pb-5 mb-6">
              <div className="flex items-center justify-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-slate-500 mb-1">
                <Building2 className="w-4 h-4 text-emerald-700" />
                <span>Sistema Único de Repouso • Brasil</span>
              </div>
              <h3 className="font-sans font-black text-xl sm:text-2xl text-slate-900 tracking-tight uppercase">
                {certData.clinicName}
              </h3>
              <p className="text-xs text-slate-600 font-sans mt-0.5">
                Departamento de Viroses Inespecíficas & Convalescença Doméstica
              </p>
            </div>

            {/* Certificate Title */}
            <div className="text-center my-6">
              <h4 className="font-sans font-black text-lg tracking-widest uppercase text-slate-900 underline decoration-emerald-500 decoration-2 underline-offset-8">
                ATESTADO MÉDICO DE AFASTAMENTO
              </h4>
            </div>

            {/* Body Text */}
            <div className="text-sm sm:text-base leading-relaxed text-justify space-y-4 my-8 font-serif">
              <p>
                Atesto para os devidos fins legais, trabalhistas e humanitários que o(a) paciente{' '}
                <span className="font-bold underline text-slate-950 font-sans">
                  {certData.patientName}
                </span>
                , esteve sob avaliação clínica nesta unidade de atendimento e{' '}
                <span className="font-bold text-slate-950">
                  necessita de {certData.daysOfRest} ({certData.daysOfRest === 1 ? 'um' : certData.daysOfRest === 3 ? 'três' : 'vários'}) dia(s)
                </span>{' '}
                de repouso absoluto a contar a partir de{' '}
                <span className="font-semibold text-slate-950 font-sans">
                  {new Date(certData.startDate).toLocaleDateString('pt-BR')}
                </span>
                .
              </p>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 font-sans text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Diagnóstico Conclusivo:</span>
                  <span className="font-bold text-slate-900">{certData.diagnosisName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">Classificação Internacional (CID):</span>
                  <span className="font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    {certData.cidCode}
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 italic">
                <strong>Recomendações expressas:</strong> {certData.notes}
              </p>
            </div>

            {/* Footer / Signature and Stamp */}
            <div className="mt-12 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
              {/* Location and Date */}
              <div className="font-sans text-xs text-slate-600 space-y-1">
                <div>
                  <strong>Local:</strong> {certData.city}
                </div>
                <div>
                  <strong>Data de Emissão:</strong>{' '}
                  {new Date(certData.startDate).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
              </div>

              {/* Signature & Stamp area */}
              <div className="relative text-center sm:text-right font-sans">
                {/* Stamp visual */}
                {hasStamped && (
                  <div className="inline-block border-3 border-red-600 rounded-lg p-2 text-red-600 font-mono font-black text-xs uppercase tracking-wider rotate-[-8deg] shadow-xs select-none bg-red-50/30">
                    <div className="border-b border-red-600 pb-0.5 text-[10px]">
                      HOMOLOGADO PELO SUS
                    </div>
                    <div className="text-sm font-extrabold my-0.5">REPOUSO CONCEDIDO</div>
                    <div className="text-[9px] text-red-700">CRM 404-VIROSE/BR</div>
                  </div>
                )}

                {/* Simulated Signature */}
                <div className="mt-4 pt-2 border-t-2 border-slate-800 text-center font-sans">
                  <div className="font-serif italic text-base text-slate-800 select-none">
                    {certData.doctorName}
                  </div>
                  <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                    {certData.doctorCrm}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    Especialista em Hidratação e Canjas
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
