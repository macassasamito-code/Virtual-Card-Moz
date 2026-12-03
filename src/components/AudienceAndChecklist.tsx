import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { TARGET_AUDIENCE, REQUIREMENTS, BENEFITS } from '../data/courseData';

export const AudienceAndChecklist: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<string[]>(['req-phone', 'req-number']);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allReady = checkedIds.length === REQUIREMENTS.length;

  return (
    <section id="para-quem" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-6 space-y-20">
        {/* Asymmetric Split: Target Audience + Interactive Requirements Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Para quem é esta formação? */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-xs font-medium text-[#0057FF] tracking-wide">
                Público-Alvo em Moçambique
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#07142B] tracking-tight mt-2">
                Para quem é esta formação?
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                O Virtual Card Moz foi estruturado para quem procura clareza prática nos pagamentos digitais internacionais a partir de Moçambique.
              </p>
            </div>

            <ol className="divide-y divide-slate-200 border-y border-slate-200">
              {TARGET_AUDIENCE.map((item, idx) => (
                <li key={item} className="py-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs font-semibold text-[#0057FF] tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="text-[15px] text-[#07142B] font-medium leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Interactive Readiness Checklist: O que vais precisar? */}
          <div className="lg:col-span-6 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#0057FF] tracking-wide">
                  Verificação Rápida · Interativo
                </div>
                <h3 className="text-2xl font-bold text-[#07142B] tracking-tight mt-1">
                  O que vais precisar?
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">
                  Marca os itens que já tens disponíveis para confirmar se estás pronto para começar.
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-lg font-bold text-[#07142B] tabular-nums">
                  {checkedIds.length}/{REQUIREMENTS.length}
                </div>
                <div className="text-xs text-slate-500">confirmados</div>
              </div>
            </div>

            {/* Clean Progress Bar */}
            <div className="mt-5 h-2 w-full rounded-full bg-slate-100 overflow-hidden" aria-hidden="true">
              <div
                className={`h-full transition-all duration-200 ${
                  allReady ? 'bg-[#0057FF]' : 'bg-[#F5B800]'
                }`}
                style={{ width: `${(checkedIds.length / REQUIREMENTS.length) * 100}%` }}
              />
            </div>

            <div className="mt-5 space-y-2.5">
              {REQUIREMENTS.map((req) => {
                const isChecked = checkedIds.includes(req.id);
                return (
                  <button
                    key={req.id}
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => toggleItem(req.id)}
                    className={`w-full text-left flex items-start gap-3.5 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-[#0057FF]/[0.05] border-[#0057FF]/30'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                        isChecked
                          ? 'bg-[#0057FF] border-[#0057FF] text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#07142B] leading-snug">
                        {req.label}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {req.hint}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-[#07142B]">
                {allReady
                  ? 'Tudo pronto! Já tens todos os requisitos para acompanhar as duas aulas práticas.'
                  : 'Marca todos os requisitos que já possuis para avaliar a tua preparação.'}
              </p>
              {checkedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedIds([])}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#07142B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Limpar
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Benefícios da formação — Asymmetric Bento Grid */}
        <div>
          <div className="max-w-2xl mb-10">
            <div className="text-xs font-medium text-[#0057FF] tracking-wide">
              Valor Prático da Formação
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#07142B] tracking-tight mt-2">
              Benefícios da formação
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
            {BENEFITS.map((benefit, index) => {
              const spanClass =
                index === 0
                  ? 'md:col-span-3 bg-[#07142B] text-white border-[#07142B]'
                  : index === 1
                  ? 'md:col-span-3 bg-white text-[#07142B] border-slate-200'
                  : 'md:col-span-2 bg-white text-[#07142B] border-slate-200';
              const isDark = index === 0;
              return (
                <div
                  key={benefit.number}
                  className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-4 ${spanClass}`}
                >
                  <div className="font-mono text-xs font-semibold tabular-nums text-[#F5B800]">
                    {benefit.number}.
                  </div>
                  <div>
                    <h3 className={`text-lg sm:text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#07142B]'}`}>
                      {benefit.title}
                    </h3>
                    <p className={`text-sm mt-2 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
